import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../server.js";
import Application from "../models/Application.js";
import Interview from "../models/Interview.js";

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Application.deleteMany({});
  await Interview.deleteMany({});
});

describe("Health & Error Handling", () => {
  it("GET /api/health returns ok when DB is connected", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.database).toBe("connected");
  });

  it("returns 400 on malformed JSON", async () => {
    const res = await request(app)
      .post("/api/applications")
      .set("Content-Type", "application/json")
      .send('{"companyName": "Google"');
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid JSON payload");
  });
});

describe("Applications API", () => {
  it("creates, retrieves, updates, and deletes an application", async () => {
    const createRes = await request(app).post("/api/applications").send({
      companyName: "Google",
      jobTitle: "Frontend Developer",
      applicationStatus: "Applied",
    });
    expect(createRes.status).toBe(201);
    expect(createRes.body.companyName).toBe("Google");

    const id = createRes.body._id;

    const listRes = await request(app).get("/api/applications");
    expect(listRes.status).toBe(200);
    expect(listRes.body).toHaveLength(1);

    const getRes = await request(app).get(`/api/applications/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body._id).toBe(id);

    const updateRes = await request(app)
      .put(`/api/applications/${id}`)
      .send({ applicationStatus: "Interview" });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.applicationStatus).toBe("Interview");

    const deleteRes = await request(app).delete(`/api/applications/${id}`);
    expect(deleteRes.status).toBe(200);

    const missingRes = await request(app).get(`/api/applications/${id}`);
    expect(missingRes.status).toBe(404);
  });

  it("rejects invalid application data and invalid ObjectIds", async () => {
    const missingFields = await request(app).post("/api/applications").send({
      companyName: "",
    });
    expect(missingFields.status).toBe(400);

    const invalidId = await request(app).get("/api/applications/not-an-id");
    expect(invalidId.status).toBe(400);
  });

  it("returns accurate dashboard stats", async () => {
    await Application.create([
      { companyName: "A", jobTitle: "Dev", applicationStatus: "Interview" },
      { companyName: "B", jobTitle: "Dev", applicationStatus: "Offer" },
      { companyName: "C", jobTitle: "Dev", applicationStatus: "Rejected" },
    ]);

    const res = await request(app).get("/api/dashboard/stats");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      total: 3,
      interviews: 1,
      offers: 1,
      rejected: 1,
    });
  });
});

describe("Interviews API & Cascade Delete", () => {
  it("creates, retrieves, updates, and deletes an interview", async () => {
    const appRes = await request(app).post("/api/applications").send({
      companyName: "Frigga Cloud",
      jobTitle: "Software Developer Intern",
    });
    const applicationId = appRes.body._id;

    const createRes = await request(app).post("/api/interviews").send({
      applicationId,
      interviewRound: "Technical Round 1",
      interviewDate: "2026-12-22",
      interviewTime: "15:00",
      interviewType: "Online",
      interviewStatus: "Scheduled",
    });
    expect(createRes.status).toBe(201);
    expect(createRes.body.applicationId.companyName).toBe("Frigga Cloud");

    const interviewId = createRes.body._id;

    const listRes = await request(app).get("/api/interviews");
    expect(listRes.status).toBe(200);
    expect(listRes.body).toHaveLength(1);

    const updateRes = await request(app)
      .put(`/api/interviews/${interviewId}`)
      .send({ interviewStatus: "Completed", outcome: "Passed" });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.interviewStatus).toBe("Completed");

    const deleteRes = await request(app).delete(`/api/interviews/${interviewId}`);
    expect(deleteRes.status).toBe(200);
  });

  it("rejects interview with nonexistent applicationId", async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).post("/api/interviews").send({
      applicationId: fakeId,
      interviewRound: "HR Round",
      interviewDate: "2026-12-22",
      interviewTime: "11:00",
    });
    expect(res.status).toBe(404);
  });

  it("cascade-deletes interviews when parent application is deleted", async () => {
    const appRes = await request(app).post("/api/applications").send({
      companyName: "TCS",
      jobTitle: "Engineer",
    });
    const applicationId = appRes.body._id;

    await request(app).post("/api/interviews").send({
      applicationId,
      interviewRound: "Round 1",
      interviewDate: "2026-12-23",
      interviewTime: "10:00",
    });

    await request(app).delete(`/api/applications/${applicationId}`);
    const remaining = await Interview.find({ applicationId });
    expect(remaining).toHaveLength(0);
  });
});

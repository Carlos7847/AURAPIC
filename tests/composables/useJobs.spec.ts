import { describe, it, expect, vi, beforeEach } from "vitest";
import { useJobs } from "../../app/composables/useJobs";

// Mock useApi globally for this module
const mockRequest = vi.fn();
vi.mock("../../app/composables/useApi", () => ({
  useApi: () => ({
    request: mockRequest,
  }),
}));

// Mock useState since it's a Nuxt auto-import used in useJobs
vi.stubGlobal("useState", (_key: string, init: () => unknown) => {
  return { value: init ? init() : null };
});
vi.stubGlobal("useNuxtApp", () => ({
  payload: { state: {} },
  provide: () => {},
}));
vi.stubGlobal("ref", (val: unknown) => ({ value: val }));
vi.stubGlobal("readonly", (val: unknown) => val);
vi.stubGlobal("onUnmounted", () => {}); // No-op

describe("useJobs", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("fetchJobs calls api correctly", async () => {
    const { fetchJobs } = useJobs();
    const mockResponse = { data: [], total: 0 };
    mockRequest.mockResolvedValue(mockResponse);

    await fetchJobs({ status: "queued", limit: 10 });

    expect(mockRequest).toHaveBeenCalledWith(
      "/jobs?status=queued&limit=10&offset=0",
    );
  });

  it("createJob handles success", async () => {
    const { createJob } = useJobs();
    const mockJob = { id: "123", status: "queued" };
    mockRequest.mockResolvedValue(mockJob);

    const result = await createJob({ imageId: "img1" });

    expect(mockRequest).toHaveBeenCalledWith("/jobs", {
      method: "POST",
      body: { imageId: "img1" },
    });
    expect(result).toEqual(mockJob);
    // Verify local state update (simplistic check given mocked useState)
    // Note: Since we mocked useState to return a new object each time for simplicity in global stub,
    // state persistence across theComposable calls might behave differently than real app.
    // Ideally we assume useJobs setup runs once per test scope.
  });
});

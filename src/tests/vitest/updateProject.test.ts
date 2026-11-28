
import { getUser } from "@/lib/actions/getUser"
import { updateProject } from "@/lib/actions/updateProject"
import { neon } from "@neondatabase/serverless"
import { beforeEach, describe, expect, it, vi } from "vitest"

vi.mock("@/lib/actions/getUser", () => ({
  getUser: vi.fn(),
}))

vi.mock("@neondatabase/serverless", () => ({
  neon: vi.fn(),
}))

describe("Update project successfully", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    process.env.DATABASE_URL = "postgres://fake-url"
  })

  it("should update project successfully", async () => {
    vi.mocked(getUser).mockResolvedValue({
      error: false,
      user: { id: "user-1" },
    } as any)

    const sqlMock = vi.fn().mockResolvedValue([])

    vi.mocked(neon).mockReturnValue(sqlMock as any)

    const formData = new FormData()

    formData.set("newName", "Meu projeto")
    formData.set("newPriority", "high")

    const result = await updateProject(
      formData,
      {
        id: "project-1",
        name: "projeto antigo",
        priority: "low",
        deadline: "2026-12-30",
      } as any,
    )

    expect(result).toEqual({
      error: false,
      message: "Projeto atualizado com sucesso",
    })

    expect(getUser).toHaveBeenCalledTimes(1)
    expect(neon).toHaveBeenCalledWith("postgres://fake-url")
    expect(sqlMock).toHaveBeenCalledTimes(1)
  })
})

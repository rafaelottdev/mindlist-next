import { beforeEach, describe, expect, it, vi } from "vitest"
import { getUser } from "@/lib/actions/getUser"
import { updateUser } from "@/lib/actions/updateUser"
import { auth } from "@/lib/auth/server"

vi.mock("@/lib/auth/server", () => ({
  auth: {
    updateUser: vi.fn(),
    changePassword: vi.fn(),
  },
}))

vi.mock("@/lib/actions/getUser", () => ({
  getUser: vi.fn(),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

describe("Update user", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("should return an error when user is not authorized", async () => {
    vi.mocked(getUser).mockResolvedValue({
      error: true,
    } as any)

    const result = await updateUser(new FormData())

    expect(result).toEqual({
      error: true,
      message: "Não Autorizado",
      newUserInfo: null,
    })

    expect(getUser).toHaveBeenCalledTimes(1)
  })

  it("should return an error when user is not found", async () => {
    vi.mocked(getUser).mockResolvedValue({
      error: false,
      user: null,
    } as any)

    const result = await updateUser(new FormData())

    expect(result).toEqual({
      error: true,
      message: "Usuario não encontrado",
    })
  })

  it("should update user name successfully", async () => {
    vi.mocked(getUser).mockResolvedValue({
      error: false,
      user: {
        id: "user-1",
        name: "Rafael",
        image: "avatar.png",
      },
    } as any)

    vi.mocked(auth.updateUser).mockResolvedValue({
      error: null,
    } as any)

    const formData = new FormData()
    formData.append("profileName", "Rafael Silva")

    const result = await updateUser(formData)

    expect(result).toEqual({
      error: false,
      message: null,
      newUserInfo: {
        newImage: "avatar.png",
        newName: "Rafael Silva",
      },
    })

    expect(auth.updateUser).toHaveBeenCalledWith({
      name: "Rafael Silva",
    })
  })

  it("should change password successfully", async () => {
    vi.mocked(getUser).mockResolvedValue({
      error: false,
      user: {
        id: "user-1",
        name: "Rafael",
        image: "avatar.png",
      },
    } as any)

    vi.mocked(auth.changePassword).mockResolvedValue({
      error: null,
    } as any)

    const formData = new FormData()
    formData.append("currentPassword", "123456")
    formData.append("newPassword", "654321")

    const result = await updateUser(formData)

    expect(result).toEqual({
      error: false,
      message: "Senha alterada com sucesso",
      newUserInfo: {
        newImage: "avatar.png",
        newName: "Rafael",
      },
      changePassword: true,
    })

    expect(auth.changePassword).toHaveBeenCalledWith({
      currentPassword: "123456",
      newPassword: "654321",
      revokeOtherSessions: true,
    })
  })
})

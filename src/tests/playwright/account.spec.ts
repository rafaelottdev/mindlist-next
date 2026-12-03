import { expect, test } from "@playwright/test"

test.describe("testing create and login account", () => {
  test("login", async ({ page }) => {
    await page.goto("/account")

    const emailInput = page.getByLabel("Email").nth(0)
    const passwordInput = page.getByLabel("Senha").nth(0)
    const sendButton = page.getByRole("button", { name: "Entrar" }).nth(0)

    await emailInput.fill("playwrighttest@gmail.com")
    await passwordInput.fill("(Play12345")
    await sendButton.click()

    await expect(page).toHaveURL("/")
  })

  test("register", async ({ page }) => {
    const email = `playwright-${Date.now()}@test.com`

    await page.goto("/account")

    const registerButton = page.getByRole("button", { name: "Cadastro" })

    await registerButton.click()

    const nameInput = page.getByLabel("Nome")
    const emailInput = page.getByLabel("Email").nth(1)
    const passwordInput = page.getByLabel("Senha").nth(1)
    const sendButton = page.getByRole("button", { name: "Entrar" }).nth(1)

    await nameInput.fill("playwright")
    await emailInput.fill(email)
    await passwordInput.fill("(Play12345")
    await sendButton.click()

    await expect(page).toHaveURL("/")
  })
})

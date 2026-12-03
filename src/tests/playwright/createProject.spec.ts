import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/account")

  const emailInput = page.getByLabel("Email").nth(0)
  const passwordInput = page.getByLabel("Senha").nth(0)
  const sendButton = page.getByRole("button", { name: "Entrar" }).nth(0)

  await emailInput.fill("playwrightTest@gmail.com")
  await passwordInput.fill("(Play12345")
  await sendButton.click()

  await expect(page).toHaveURL("/")

  const deleteButtons = page.getByRole("button", {
    name: "Excluir projeto",
  })

  while ((await deleteButtons.count()) > 0) {
    const previousCount = await deleteButtons.count()

    await deleteButtons.first().click()

    await page
      .getByRole("button", {
        name: "Sim",
      })
      .click()

    await expect(deleteButtons).toHaveCount(previousCount - 1)
  }
})

test("should create project", async ({ page }) => {
  const addProjectButton = page.getByRole("button", {
    name: "Adicionar Projeto",
  })
  await addProjectButton.click()

  const projectName = page.getByLabel("Nome do Projeto")
  const projectDate = page.getByLabel("Data Limite")
  const projectLowPriority = page.getByLabel("Baixa")
  const addTagButton = page.getByRole("button", { name: "Adicionar Tags" })
  const bookTag = page.getByRole("button", { name: "Livros" })
  const createProjectButton = page.getByRole("button", {
    name: "Criar Projeto",
  })

  await projectName.fill("projeto 1")
  await projectDate.fill("2050-02-20")
  await projectLowPriority.click()
  await addTagButton.click()
  await bookTag.click()
  await createProjectButton.click()

  await expect(page).toHaveURL(/\/project\/\d+/)
})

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

  const addProjectButton = page.getByRole("button", {
    name: "Adicionar Projeto",
  })
  await addProjectButton.click()

  const projectName = page.getByLabel("Nome do Projeto")
  const projectDate = page.getByLabel("Data Limite")
  const projectLowPriority = page.getByLabel("Baixa")
  const addTagButton = page.getByRole("button", {
    name: "Adicionar Tags",
  })
  const bookTag = page.getByRole("button", { name: "Livros" })
  const createProjectButton = page.getByRole("button", {
    name: "Criar Projeto",
  })

  await projectName.fill("projeto")
  await projectDate.fill("2050-02-20")
  await projectLowPriority.click()
  await addTagButton.click()
  await bookTag.click()
  await createProjectButton.click()

  await expect(page).toHaveURL(/\/project\/\d+/)

  const addListButton = page.getByRole("button", { name: "Add Lista" })
  await addListButton.click()

  const listNameInput = page.getByLabel("Nome da Lista")
  const listLowPriority = page.getByLabel("Baixa")
  const createListButton = page.getByRole("button", { name: "Criar" })

  await listNameInput.fill("lista 1")
  await listLowPriority.click()
  await createListButton.click()

  await expect(page.getByText("lista 1")).toBeVisible()
})

test("should create task", async ({ page }) => {
  const addTaskButton = page.getByRole("button", { name: "Adicionar Tarefa" })
  const taskName = page.getByPlaceholder("Digite um titulo")
  const createTaskButton = page.getByRole("button", { name: "Criar" })
  const closeTaskFormButton = page.getByRole("button", {
    name: "closeTaskForm",
  })

  await addTaskButton.click()
  await taskName.fill("tarefa 1")
  await createTaskButton.click()
  await closeTaskFormButton.click()

  await expect(page.getByText("tarefa 1")).toBeVisible()
})

test("should edit task", async ({ page }) => {
  const addTaskButton = page.getByRole("button", { name: "Adicionar Tarefa" })
  const taskName = page.getByPlaceholder("Digite um titulo")
  const createTaskButton = page.getByRole("button", { name: "Criar" })
  const closeTaskFormButton = page.getByRole("button", {
    name: "closeTaskForm",
  })

  await addTaskButton.click()
  await taskName.fill("tarefa 1")
  await createTaskButton.click()
  await closeTaskFormButton.click()

  await expect(page.getByText("tarefa 1")).toBeVisible()

  const taskMenuButton = page
    .getByRole("button", {
      name: "openTaskMenu",
    })
    .nth(0)
  const editTask = page.getByRole("button", { name: "editTaskButton" }).nth(0)
  const editTaskNameInput = page
    .getByRole("textbox", {
      name: "editTaskNameInput",
    })
    .nth(0)
  const editTaskButton = page.getByRole("button", { name: "Editar" }).nth(0)

  await taskMenuButton.click()
  await editTask.click()
  await editTaskNameInput.fill("novo nome tarefa")
  await editTaskButton.click()

  await expect(page.getByText("novo nome tarefa")).toBeVisible()
})

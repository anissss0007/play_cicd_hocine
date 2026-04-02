import { test, expect } from '@playwright/test'


test("inscription", { tag: "@regression" }, async ({ page }) => {


  let random1 = Math.floor(Math.random() * 125) + 1
  let mdp = "Anissss@" + random1
  let mail = "abdellaouianis" + random1 + "@gmail.com"

  await page.goto("https://thrundrz.fr/gestion/");
  await page.getByRole("link", { name: "Création du compte" }).click()
  await expect(page).toHaveURL("https://thrundrz.fr/gestion/newcompte");

  await page.getByRole("textbox", { name: "Jean Dupont" }).fill("anis")
  await page.getByRole("textbox", { name: "contact@societe.com" }).fill(mail)
  await page.getByRole("textbox", { name: "+33 6 12 34 56 78" }).fill("+33 6 35 58 53 74")

  //await page.getByPlaceholder("+33 6 12 34 56 78").fill("+33 6 35 58 53 74")

  let random2 = Math.floor(Math.random() * 2000)
  let siret = "1000000000" + random2

  await page.getByRole("textbox", { name: "12345678901234" }).fill(siret)
  await page.getByRole("textbox", { name: "********" }).fill(mdp)

  await page.getByRole("button", { name: "S'inscrire" }).click()

  await expect(page).toHaveURL("https://thrundrz.fr/gestion/EspaceClient");





















})

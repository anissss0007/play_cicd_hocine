# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: example.spec.ts >> inscription
- Location: tests\example.spec.ts:4:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://thrundrz.fr/gestion/EspaceClient"
Received: "https://thrundrz.fr/gestion/newcompte"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    8 × unexpected value "https://thrundrz.fr/gestion/newcompte"

```

# Page snapshot

```yaml
- generic [ref=e5]:
  - generic [ref=e6]:
    - heading "Créer un compte" [level=1] [ref=e7]
    - paragraph [ref=e8]: Remplissez les informations pour vous inscrire.
  - generic [ref=e9]: Cet email est déjà utilisé.
  - generic [ref=e10]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13]: Nom complet
        - generic [ref=e14]:
          - img [ref=e15]
          - textbox "Jean Dupont" [ref=e17]: anis
      - generic [ref=e18]:
        - generic [ref=e19]: Email
        - generic [ref=e20]:
          - img [ref=e21]
          - textbox "contact@societe.com" [ref=e23]: abdellaouianis103@gmail.com
    - generic [ref=e24]:
      - generic [ref=e25]: Téléphone
      - generic [ref=e26]:
        - img [ref=e27]
        - textbox "+33 6 12 34 56 78" [ref=e29]: +33 6 35 58 53 74
    - generic [ref=e30]:
      - generic [ref=e31]:
        - generic [ref=e32]: Numéro SIRET
        - generic [ref=e33]:
          - img [ref=e34]
          - textbox "12345678901234" [ref=e36]: "1000000000758"
      - generic [ref=e37]:
        - generic [ref=e38]: Mot de passe
        - generic [ref=e39]:
          - img [ref=e40]
          - textbox "********" [ref=e42]: Anissss@103
          - button "Afficher" [ref=e43] [cursor=pointer]
    - generic [ref=e44]:
      - generic [ref=e45]: Code promo (facultatif)
      - generic [ref=e46]:
        - img [ref=e47]
        - textbox "PROMO2025" [ref=e49]
    - button "S'inscrire" [ref=e50] [cursor=pointer]
  - generic [ref=e51]:
    - text: Déjà un compte ?
    - link "Se connecter" [ref=e52] [cursor=pointer]:
      - /url: /gestion/login
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | 
  4  | test("inscription", { tag: "@regression" }, async ({ page }) => {
  5  | 
  6  | 
  7  |   let random1 = Math.floor(Math.random() * 125) + 1
  8  |   let mdp = "Anissss@" + random1
  9  |   let mail = "abdellaouianis" + random1 + "@gmail.com"
  10 | 
  11 |   await page.goto("https://thrundrz.fr/gestion/");
  12 |   await page.getByRole("link", { name: "Création du compte" }).click()
  13 |   await expect(page).toHaveURL("https://thrundrz.fr/gestion/newcompte");
  14 | 
  15 |   await page.getByRole("textbox", { name: "Jean Dupont" }).fill("anis")
  16 |   await page.getByRole("textbox", { name: "contact@societe.com" }).fill(mail)
  17 |   await page.getByRole("textbox", { name: "+33 6 12 34 56 78" }).fill("+33 6 35 58 53 74")
  18 | 
  19 |   //await page.getByPlaceholder("+33 6 12 34 56 78").fill("+33 6 35 58 53 74")
  20 | 
  21 |   let random2 = Math.floor(Math.random() * 2000)
  22 |   let siret = "1000000000" + random2
  23 | 
  24 |   await page.getByRole("textbox", { name: "12345678901234" }).fill(siret)
  25 |   await page.getByRole("textbox", { name: "********" }).fill(mdp)
  26 | 
  27 |   await page.getByRole("button", { name: "S'inscrire" }).click()
  28 | 
> 29 |   await expect(page).toHaveURL("https://thrundrz.fr/gestion/EspaceClient");
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  30 | 
  31 | 
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | 
  41 | 
  42 | 
  43 | 
  44 | 
  45 | 
  46 | 
  47 | 
  48 | 
  49 | 
  50 | 
  51 | })
  52 | 
```
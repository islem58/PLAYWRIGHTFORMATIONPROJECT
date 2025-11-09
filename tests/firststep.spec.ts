import {test} from '@playwright/test'

//mettre le lien de l'environnement à tester pour ne pas répèter la ligne à chaque fois
test.beforeEach(async ({page}) => {
  await page.goto('https://saucelabs.com/')

})

test.describe('Suite 1', () => {
    test('user-facing-locator', async ({page}) => {
    await page.getByRole('textbox', {name:"Username"}).click()
    })
})












//partie de test 1
//regrouper mes suites de test
//test.describe('Ma suite de test', () =>{ test('visiter la page web', () => { })

//partie de test 2
/*test('test1', async ({page}) => {
    await page.getByText('Form Authentication').click()
})

test('test2', async ({page}) => {
    await page.getByText('Forgot Password').click()
})*/

//partie de test 3
/*test.beforeEach(async ({page}) => {
  await page.goto('https://the-internet.herokuapp.com/')
  await page.getByText('Form Authentication').click()
})
    test('Locator syntaxe rules', async ({page}) => {

    //tag name
    await page.locator('input').first().click()

    //id
    await page.locator('#username').click()

    //class value
    await page.locator('.subheader').click()

    //attribue
    await page.locator('[type="text"]').click

    //class value (full)
    await page.locator('[class="large-6 small-12 columns"]').click

    //combiner different selector
    await page.locator('input[type="text"][name="username"]').click

    //matcher le texte partiellement
    await page.locator(':text("Pag")').click

    //matcher le texte exact
    await page.locator(':text-is("Login Page")').click
})*/

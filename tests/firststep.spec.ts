import {test} from '@playwright/test'


test('visiter la page web', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/')
    await page.getByText('Form Authentication').click()

})




//regrouper mes suites de test
//test.describe('Ma suite de test', () =>{ test('visiter la page web', () => { })
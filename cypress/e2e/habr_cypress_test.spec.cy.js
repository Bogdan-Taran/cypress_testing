describe('Cypress Tests', () => {
    it('None-existent login test', () => {
        cy.fixture('cypressTest').then(data => {
            cy.log('Переходим на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод несуществующего логина')
            cy.get('input.form-input--text').type(data.none_existent_login)

            cy.log('Ввод несуществующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.none_existent_password)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.log('Проверка что появился элемент ошибки')
            cy.get('div.form-error').should('exist')
        })
    })
})
describe('Create a new need by employee', () => {
   it('Create a new need success', () => {
       cy.fixture('profteamTest').then(data =>{
           cy.log('Переход на страницу авторизации')
           cy.visit(data.login_url)

           cy.log('Ввод существующего логина')
           cy.get('input.form-input--text').first().type(data.employeeLogin)

           cy.log('Ввод несуществующего пароля')
           cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

           cy.log('Клик по кнопке войти')
           cy.get('div[class="login-form__button"] button[type="submit"]').click()

           cy.wait(2000);

           cy.log('Проверка переброса на главную страницу')
           cy.get('button.user-avatar-info__button-logout').should('exist')

           cy.log('Переход на страницу потребностей')
           cy.visit(data.needs_url)

           cy.log('Нажатие на кнопку потребностей')
           cy.get('div.needs-block__filters-wrapper button[type="submit"]').click()

           cy.log('Ввод названия')
           cy.get('div.form-control--responsive input[placeholder="Кладовщик"]:visible').type(data.need_name)

           cy.log('Выбор типа заработной платы')
           cy.contains('label', 'Фиксированная').click()

           cy.log('Ввод зарплаты')
           cy.get('input[placeholder="100000"').type(data.salary)

           cy.log('Ввод обязанностей')
           cy.get('textarea[placeholder="Обязанности сотрудника"]:visible').type(data.duties)

           cy.log('Ввод требований')
           cy.get('textarea[placeholder="Ваши требования"]:visible').type(data.duties)

           cy.log('Нажатие на кнопку создания')
           cy.get('.desktop-modal__content', { timeout: 1000 }).should('be.visible')
           cy.get('.desktop-modal__content > .vacancy-need-wrapper > .form > .form__buttons > .button').click({ force: true })
           cy.log('Проверка создания потребности')
           cy.contains('h2', data.need_name).should('exist')

           cy.log('Публикация')
           cy.get(':nth-child(1) > .need-item__info-wrapper > .need-item__footer-wrapper > .need-footer > .need-footer__button-wrapper > .button__background-color-green').click()

       })
   })

    it('Create a new need with fail', () => {
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод существующего логина')
            cy.get('input.form-input--text').first().type(data.employeeLogin)

            cy.log('Ввод несуществующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.log('Проверка переброса на главную страницу')
            cy.get('button.user-avatar-info__button-logout').should('exist')

            cy.log('Переход на страницу потребностей')
            cy.visit(data.needs_url)

            cy.log('Нажатие на кнопку потребностей')
            cy.get('div.needs-block__filters-wrapper button[type="submit"]').click()

            cy.log('Ввод названия')
            cy.get('div.form-control--responsive input[placeholder="Кладовщик"]:visible').type(' ')

            cy.log('Выбор типа заработной платы')
            cy.get('.desktop-modal__content > .vacancy-need-wrapper > .form > :nth-child(1) > .form__labels > .labels > :nth-child(2) > .salary-field > .salary-field__wrapper--bottom > .radio-list > :nth-child(2) > .radio-component__label').click()

            cy.log('Ввод обязанностей')
            cy.get('textarea[placeholder="Обязанности сотрудника"]:visible').type(' ')

            cy.log('Ввод требований')
            cy.get('textarea[placeholder="Ваши требования"]:visible').type(' ')

            cy.log('Нажатие на кнопку создания')
            cy.get('.desktop-modal__content', { timeout: 1000 }).should('be.visible')
            cy.get('.desktop-modal__content > .vacancy-need-wrapper > .form > .form__buttons > .button').click({ force: true })
            cy.log('Проверка создания потребности')
            cy.contains('h2', data.need_name).should(' ')
        })
    })


    it('See need page success', () => {
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу просомтра потребностей')
            cy.visit('https://dev.profteam.su/needs')

            cy.log('Ввод фильтров')
            cy.get('.form-input--text').type('свар')
            cy.get(':nth-child(3) > .radio-component__label').click()

            cy.log('Нажатие на поиск')
            cy.get('div.search-input__field > .button').click()

        })
    })

    it('See need page fail', () => {
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу просомтра потребностей')
            cy.visit('https://dev.profteam.su/needs')

            cy.log('Ввод фильтров')
            cy.get('.form-input--text').type(' ')

            cy.log('Нажатие на поиск')
            cy.get('div.search-input__field > .button').click()

            cy.get('.infinite-loader > :nth-child(1)').should('exist')
        })
    })

    it('Responding to need by student success', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Выход из аккаунта работодателя')
            cy.visit('https://dev.profteam.su')
            cy.get('[href="/login"] > .button').click()

            cy.wait(1000)

            cy.log('Авторизация студентом')
            cy.get('.form-input--text').type(data.studentLogin)
            cy.get('.form-input--password').type(data.studentPassword)
            cy.wait(1500)
            cy.log('Клик войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.log('Проверка переброса на главную страницу')
            cy.get('button.user-avatar-info__button-logout').should('exist')

            cy.log('Переход на потребности')
            cy.get(':nth-child(1) > .header__nav > [href="/needs"] > .header__label').click()
            cy.wait(5000)
            cy.log('Отклик на новую потребность')
            cy.get(':nth-child(1) > .need-item__info-wrapper > .need-item__footer-wrapper > .need-footer > .need-footer__button-wrapper > .button__background-color-green').click()
        })
    })

    it('Responding to need by student fail', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Выход из аккаунта работодателя')
            cy.visit('https://dev.profteam.su')
            cy.get('[href="/login"] > .button').click()

            cy.wait(1000)

            cy.log('Авторизация студентом')
            cy.get('.form-input--text').type(data.studentLogin)
            cy.get('.form-input--password').type(data.studentPassword)
            cy.wait(1500)
            cy.log('Клик войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.log('Проверка переброса на главную страницу')
            cy.get('button.user-avatar-info__button-logout').should('exist')

            cy.log('Переход на потребности')
            cy.get(':nth-child(1) > .header__nav > [href="/needs"] > .header__label').click()
            cy.wait(5000)

            cy.log('Ввод фильтров')
            cy.get('.form-input--text').type("SELECT * FROM users  WHERE name LIKE '%' + ' OR '1'='1' + '%'")

            cy.log('Нажатие на поиск')
            cy.get('div.search-input__field > .button').click()

            cy.get('.need-list__failed-loading > .card-title').should('exist')

        })
    })

    it('Admitting the response by employee success', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод существующего логина')
            cy.get('input.form-input--text').first().type(data.employeeLogin)

            cy.log('Ввод несуществующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.visit('https://dev.profteam.su/account/responses')
            cy.get(':nth-child(1) > .responses-list-item__actions > :nth-child(1)').click()

            cy.log('Взамодействие внутри рабочего пространства')
            cy.get('.infinite-loader > :nth-child(1) > .button').click()
            cy.wait(2000)
            cy.get('.form-area').type('В доту играете?')
            cy.get('.comment-textarea__buttons > :nth-child(2) > .base-icon').click()
            cy.wait(2000)
            cy.get('.comment-message__text').should('exist')
        })
    })

    it('Admitting the response by employee fail', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод существующего логина')
            cy.get('input.form-input--text').first().type(data.employeeLogin)

            cy.log('Ввод существующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            

        })
    })


    it('Interact in workspace by student success', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.visit('https://dev.profteam.su')
            cy.get('[href="/login"] > .button').click()
            cy.wait(1000)
            cy.log('Авторизация студентом')
            cy.get('.form-input--text').type(data.studentLogin)
            cy.get('.form-input--password').type(data.studentPassword)
            cy.wait(1500)
            cy.log('Клик войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000)

            cy.visit('https://dev.profteam.su/account/responses')
            cy.get('.navigation-item__title--active').click()
            cy.get(':nth-child(1) > .responses-list-item__content-company > .button').click()
            cy.get('.form-area').type('Нет')
            cy.get('.comment-textarea__buttons > :nth-child(2) > .base-icon').click()
            cy.get(':nth-child(2) > :nth-child(2) > .base-comment__content > .detailed-workspace-activity-comments__message > .comment-message > .comment-message__text').should('exist')
        })
    })

    it('Interact in workspace by student fail', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.visit('https://dev.profteam.su')
            cy.get('[href="/login"] > .button').click()
            cy.wait(1000)
            cy.log('Авторизация студентом')
            cy.get('.form-input--text').type(data.studentLogin)
            cy.get('.form-input--password').type(data.studentPassword)
            cy.wait(1500)
            cy.log('Клик войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000)

            cy.visit('https://dev.profteam.su/account/responses')
            cy.get('.navigation-item__title--active').click()
            cy.get(':nth-child(1) > .responses-list-item__content-company > .button').click()
            cy.get('.form-area').type("alert('Это пример вывода сообщения');")
            cy.get('.comment-textarea__buttons > :nth-child(2) > .base-icon').click()
            cy.get(':nth-child(2) > :nth-child(2) > .base-comment__content > .detailed-workspace-activity-comments__message > .comment-message > .comment-message__text').should('exist')
        })
    })

    it('Change status workspace success', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод существующего логина')
            cy.get('input.form-input--text').first().type(data.employeeLogin)

            cy.log('Ввод несуществующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.visit('https://dev.profteam.su/account/responses')

            cy.log('Взамодействие внутри рабочего пространства')
            cy.get('.infinite-loader > :nth-child(1) > .button').click()
            cy.wait(2000)
            cy.get('.form-area').type('Тогда не интересно')
            cy.get('.comment-textarea__buttons > :nth-child(2) > .base-icon').click()
            cy.wait(2000)
            cy.get('.status-open__buttons > :nth-child(2)').click()
            cy.get('.status-close__text').should('exist')
        })
    })

    it('Change status workspace fail', () =>{
        cy.fixture('profteamTest').then(data =>{
            cy.log('Переход на страницу авторизации')
            cy.visit(data.login_url)

            cy.log('Ввод существующего логина')
            cy.get('input.form-input--text').first().type(data.employeeLogin)

            cy.log('Ввод существующего пароля')
            cy.get('input[class="form-input--password form-input"]').type(data.employeePasword)

            cy.log('Клик по кнопке войти')
            cy.get('div[class="login-form__button"] button[type="submit"]').click()

            cy.wait(2000);

            cy.visit('https://dev.profteam.su/account/responses')

            cy.log('Взамодействие внутри рабочего пространства')
            cy.get('.infinite-loader > :nth-child(1) > .button').click()
            cy.wait(2000)
            
        })
    })
});
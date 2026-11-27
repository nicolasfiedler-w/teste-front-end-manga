
const { test, expect } = require('@playwright/test');

test('Testar cadastro de obra', async ({ page }) => {

    await page.goto('http://localhost:8081/auth');

    await page.locator('#login-email').fill('admin@mangabase.com');
    await page.locator('#login-senha').fill('123456');

    await page.getByRole('button', {
        name: 'Entrar no sistema',
        exact: true
    }).click();

    await expect(page).toHaveURL(/dashboard/);

    console.log('Login realizado com sucesso!');

    await page.goto('http://localhost:8081/cadastro');

    await expect(page.locator('#form-obra')).toBeVisible();

    const titulo = `One Piece Teste ${Date.now()}`;

    await page.locator('#titulo').fill(titulo);

    await page.locator('[data-tipo-opcao="manga"]').click();

    await page.locator('#autor').fill('Eiichiro Oda');

    await page.locator('#editora').fill('Shueisha');

    await page.locator('#sinopse').fill(
        'Um jovem pirata parte em uma aventura em busca de um tesouro lendário.'
    );

    await page.locator('#ano_lancamento').fill('1997');

    await page.locator('#volumetria').fill('107+ volumes');

    await page.locator('#classificacao_etaria').selectOption('12');

    await page.locator('[data-genero="Ação"]').click();

    await page.locator('[data-genero="Aventura"]').click();

    await page.locator('[data-genero="Fantasia"]').click();

    await page.locator('[data-genero="Shonen"]').click();

    await page.locator('[data-status-opcao="em_andamento"]').click();

    await expect(page.locator('#titulo')).toHaveValue(titulo);

    await expect(page.locator('#tipo')).toHaveValue('manga');

    await expect(page.locator('#status')).toHaveValue('em_andamento');

    await expect(page.locator('#previa-titulo')).toHaveText(titulo);

    await expect(page.locator('#previa-autor')).toHaveText('Eiichiro Oda');

    await page.locator('#btn-validar').click();

    const [respostaCadastro] = await Promise.all([
        page.waitForResponse(resposta =>
            resposta.url().includes('/api/v1/mangas') &&
            resposta.request().method() === 'POST'
        ),
        page.locator('#btn-enviar').click()
    ]);

    expect(respostaCadastro.ok()).toBeTruthy();

    console.log('Obra cadastrada com sucesso!');

});

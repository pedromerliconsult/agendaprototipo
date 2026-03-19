# Deploy no Hostinger

Este projeto esta pronto para hospedagem estatica.

## O que enviar

Suba a pasta inteira mantendo a estrutura:

- `index.html`
- `forgot-password.html`
- `clinic-admin/`
- `patient-portal/`
- `super-admin/`
- `js/`
- `styles/`
- `.htaccess`

## Onde publicar

No Hostinger, envie tudo para a pasta `public_html/` do dominio.

## Como vai funcionar

- O sistema roda sem build.
- Os dados demo ficam em `localStorage` do navegador.
- Login, dashboards e cadastros funcionam em modo local/demo.
- O arquivo `.htaccess` ja define `UTF-8`, `index.html` como entrada e cache basico para arquivos estaticos.

## Credenciais demo

- `superadmin@agendahealth.com` / `super123`
- `admin@clinicamodelo.com.br` / `admin123`

## Importante

Se voce limpar o navegador ou abrir em outro dispositivo, os dados demo recomecam do zero porque ficam salvos localmente no browser.

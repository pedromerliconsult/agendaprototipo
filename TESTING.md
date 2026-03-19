# Teste Local do Webapp

## Servidor local

Abra o PowerShell dentro da pasta do projeto e rode:

```powershell
cd "C:\Users\pedro\Downloads\projeto clinica\code_sandbox_light_441d4aa1_1773516174"
py -3 -m http.server 4173
```

Depois abra no navegador:

- `http://127.0.0.1:4173/`

## Credenciais demo

- `superadmin@agendahealth.com` / `super123`
- `admin@clinicamodelo.com.br` / `admin123`

## Checklist rapido

1. Landing e login.
2. Dashboard da clinica.
3. Agenda: criar um agendamento.
4. Pacientes: criar, editar e excluir.
5. Servicos: criar e editar.
6. Pacotes e financeiro.
7. Super admin dashboard.
8. Portal do paciente: gerar codigo e entrar.

## Observacao

Os dados ficam em `localStorage`, entao limpar o navegador reinicia o ambiente demo.

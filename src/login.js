const usuarios = [
    {
        id: 1,
        nome: "mateus",
        email: "mateus.rodrigues@example.com",
        senha: "123456",
        expirado: false
    },
    {
        id: 2,
        nome: "ana",
        email: "anaSilva@example.com",
        senha: "654321",
        expirado: true
    },
    {
        id: 3,
        nome: "joão",
        email: "joaocosta@example.com",
        senha: "982310",
        expirado: false
    }
];

export function Fazerlogin(email, senha) {

    const usuario = usuarios.find(
        u => u.email === email
    );

    if (!usuario) {
        return "Usuário não existe";
    }

    if (usuario.senha !== senha) {
        return "Senha incorreta";
    }

    if (usuario.expirado === true) {
        return "credenciais expiradas";
    }

    return "Login deu bom";
}
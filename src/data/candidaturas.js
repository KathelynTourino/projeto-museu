const candidaturas = [
    {
        id: 1,
        id_voluntario: 1,
        id_oportunidade: 1,
        data_candidatura: '2026-11-01',
        status: 'PENDENTE',
        nome: 'Carlos Lima',
        email: 'carlos.lima@email.com',
        telefone: '(11) 98765-4321',
        area: 'Recepção',
        disponibilidade: 'Terças e quintas, tarde',
        ativo: true
    },
    {
        id: 2,
        id_voluntario: 2,
        id_oportunidade: 2,
        data_candidatura: '2026-11-02',
        status: 'APROVADA',
        nome: 'Beatriz Souza',
        email: 'beatriz.souza@email.com',
        telefone: '(19) 99876-1122',
        area: 'Acervo',
        disponibilidade: 'Segundas, tarde',
        ativo: true
    },
    {
        id: 3,
        id_voluntario: 3,
        id_oportunidade: 3,
        data_candidatura: '2026-11-03',
        status: 'PENDENTE',
        nome: 'Rafael Torres',
        email: 'rafael.torres@email.com',
        telefone: '(11) 97654-3210',
        area: 'Eventos',
        disponibilidade: 'Domingos, dia todo',
        ativo: false
    }
];

module.exports = candidaturas;

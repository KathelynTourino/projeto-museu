-- =========================================
-- DADOS DE TESTE - MÓDULO DE VOLUNTARIADO
-- =========================================

-- 1. USUARIO
INSERT INTO USUARIO (nome, cpf, email, telefone)
VALUES
('João Teste', '12345678901', 'joao.teste@exemplo.com', '11999999999'),
('Maria Teste', '98765432100', 'maria.teste@exemplo.com', '11988888888');

-- 2. PERFIL_USUARIO
INSERT INTO PERFIL_USUARIO (nome)
VALUES
('Voluntário'),
('Responsável');

-- 3. USUARIO_PERFIL
INSERT INTO USUARIO_PERFIL (id_usuario, id_perfil)
SELECT u.id_usuario, p.id_perfil
FROM USUARIO u
JOIN PERFIL_USUARIO p ON p.nome = 'Voluntário'
WHERE u.email = 'joao.teste@exemplo.com';

INSERT INTO USUARIO_PERFIL (id_usuario, id_perfil)
SELECT u.id_usuario, p.id_perfil
FROM USUARIO u
JOIN PERFIL_USUARIO p ON p.nome = 'Responsável'
WHERE u.email = 'maria.teste@exemplo.com';

-- 4. VOLUNTARIO
INSERT INTO VOLUNTARIO (id_usuario, experiencia, formacao)
SELECT id_usuario, 'Experiência em atividades culturais', 'Ensino médio'
FROM USUARIO
WHERE email = 'joao.teste@exemplo.com';

-- 5. HABILIDADE
INSERT INTO HABILIDADE (nome)
VALUES
('Organização'),
('Comunicação'),
('Pesquisa histórica'),
('Atendimento ao público'),
('Catalogação de acervo'),
('Informática'),
('Organização de eventos');

-- 6. VOLUNTARIO_HABILIDADE
INSERT INTO VOLUNTARIO_HABILIDADE (id_voluntario, id_habilidade)
SELECT v.id_voluntario, h.id_habilidade
FROM VOLUNTARIO v
JOIN USUARIO u ON u.id_usuario = v.id_usuario
JOIN HABILIDADE h ON h.nome = 'Organização'
WHERE u.email = 'joao.teste@exemplo.com';

-- 7. DISPONIBILIDADE
INSERT INTO DISPONIBILIDADE
(id_voluntario, dia_semana, hora_inicio, hora_fim)
SELECT id_voluntario, 'Segunda-feira', '08:00:00', '12:00:00'
FROM VOLUNTARIO v
JOIN USUARIO u ON u.id_usuario = v.id_usuario
WHERE u.email = 'joao.teste@exemplo.com';

-- 8. RESPONSAVEL
INSERT INTO RESPONSAVEL (id_usuario, cargo)
SELECT id_usuario, 'Coordenador'
FROM USUARIO
WHERE email = 'maria.teste@exemplo.com';

-- 9. TIPO_OPORTUNIDADE
INSERT INTO TIPO_OPORTUNIDADE (nome)
VALUES ('Organização de eventos');

-- 10. INSTITUICAO
INSERT INTO INSTITUICAO
(nome, area_atuacao, telefone, email, status)
VALUES
('Museu da Música - Teste', 'Cultura', '1133334444',
 'museu.teste@exemplo.com', 'Ativa');

-- 11. OPORTUNIDADE
INSERT INTO OPORTUNIDADE (
    id_responsavel,
    id_instituicao,
    id_tipo_oportunidade,
    titulo,
    descricao,
    data_inicio,
    data_fim,
    local,
    quantidade_vagas,
    status
)
SELECT
    r.id_responsavel,
    i.id_instituicao,
    t.id_tipo_oportunidade,
    'Organização de evento cultural',
    'Auxiliar na organização de um evento do museu.',
    '2026-12-10',
    '2026-12-10',
    'Museu da Música',
    5,
    'Aberta'
FROM RESPONSAVEL r
JOIN USUARIO u ON u.id_usuario = r.id_usuario
JOIN INSTITUICAO i ON i.nome = 'Museu da Música - Teste'
JOIN TIPO_OPORTUNIDADE t ON t.nome = 'Organização de eventos'
WHERE u.email = 'maria.teste@exemplo.com';

-- 12. CANDIDATURA
INSERT INTO CANDIDATURA (
    id_voluntario,
    id_oportunidade,
    status,
    observacao
)
SELECT
    v.id_voluntario,
    o.id_oportunidade,
    'Pendente',
    'Candidatura realizada para teste.'
FROM VOLUNTARIO v
JOIN USUARIO u ON u.id_usuario = v.id_usuario
JOIN OPORTUNIDADE o
    ON o.titulo = 'Organização de evento cultural'
WHERE u.email = 'joao.teste@exemplo.com';

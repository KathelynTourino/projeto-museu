-- ============================================================
-- 1. USUARIOS E PERFIS
-- ============================================================

CREATE TABLE IF NOT EXISTS USUARIO (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    cpf CHAR(11) NULL,
    email VARCHAR(150) NOT NULL,
    senha_hash VARCHAR(255) NULL,
    telefone VARCHAR(20) NULL,
    data_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_usuario_cpf UNIQUE (cpf),
    CONSTRAINT uq_usuario_email UNIQUE (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS PERFIL_USUARIO (
    id_perfil INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    CONSTRAINT uq_perfil_usuario_nome UNIQUE (nome)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS USUARIO_PERFIL (
    id_usuario INT NOT NULL,
    id_perfil INT NOT NULL,
    PRIMARY KEY (id_usuario, id_perfil),
    CONSTRAINT fk_usuario_perfil_usuario
        FOREIGN KEY (id_usuario) REFERENCES USUARIO(id_usuario),
    CONSTRAINT fk_usuario_perfil_perfil
        FOREIGN KEY (id_perfil) REFERENCES PERFIL_USUARIO(id_perfil)
) ENGINE=InnoDB;

-- ============================================================
-- 2. VOLUNTARIOS, HABILIDADES E DISPONIBILIDADES
-- ============================================================

CREATE TABLE IF NOT EXISTS VOLUNTARIO (
    id_voluntario INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    experiencia TEXT NULL,
    formacao VARCHAR(200) NULL,
    CONSTRAINT uq_voluntario_usuario UNIQUE (id_usuario),
    CONSTRAINT fk_voluntario_usuario
        FOREIGN KEY (id_usuario) REFERENCES USUARIO(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS HABILIDADE (
    id_habilidade INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    CONSTRAINT uq_habilidade_nome UNIQUE (nome)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS VOLUNTARIO_HABILIDADE (
    id_voluntario INT NOT NULL,
    id_habilidade INT NOT NULL,
    PRIMARY KEY (id_voluntario, id_habilidade),
    CONSTRAINT fk_vol_hab_voluntario
        FOREIGN KEY (id_voluntario) REFERENCES VOLUNTARIO(id_voluntario),
    CONSTRAINT fk_vol_hab_habilidade
        FOREIGN KEY (id_habilidade) REFERENCES HABILIDADE(id_habilidade)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS DISPONIBILIDADE (
    id_disponibilidade INT AUTO_INCREMENT PRIMARY KEY,
    id_voluntario INT NOT NULL,
    dia_semana VARCHAR(15) NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fim TIME NOT NULL,
    CONSTRAINT fk_disponibilidade_voluntario
        FOREIGN KEY (id_voluntario) REFERENCES VOLUNTARIO(id_voluntario)
) ENGINE=InnoDB;

-- ============================================================
-- 3. RESPONSAVEIS, TIPOS E OPORTUNIDADES
-- ============================================================

CREATE TABLE IF NOT EXISTS RESPONSAVEL (
    id_responsavel INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    CONSTRAINT uq_responsavel_usuario UNIQUE (id_usuario),
    CONSTRAINT fk_responsavel_usuario
        FOREIGN KEY (id_usuario) REFERENCES USUARIO(id_usuario)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS TIPO_OPORTUNIDADE (
    id_tipo_oportunidade INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    CONSTRAINT uq_tipo_oportunidade_nome UNIQUE (nome)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS INSTITUICAO (
    id_instituicao INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(200) NOT NULL,
    cnpj CHAR(14) NULL,
    area_atuacao VARCHAR(150) NULL,
    telefone VARCHAR(20) NULL,
    email VARCHAR(150) NULL,
    status VARCHAR(30) NULL,
    CONSTRAINT uq_instituicao_cnpj UNIQUE (cnpj)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS OPORTUNIDADE (
    id_oportunidade INT AUTO_INCREMENT PRIMARY KEY,
    id_responsavel INT NOT NULL,
    id_instituicao INT NULL,
    id_tipo_oportunidade INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    data_inicio DATE NOT NULL,
    data_fim DATE NULL,
    hora_inicio TIME NULL,
    hora_fim TIME NULL,
    local VARCHAR(200) NOT NULL,
    quantidade_vagas INT NOT NULL,
    status VARCHAR(30) NOT NULL,
    CONSTRAINT chk_oportunidade_quantidade_vagas
        CHECK (quantidade_vagas > 0),
    CONSTRAINT fk_oportunidade_responsavel
        FOREIGN KEY (id_responsavel) REFERENCES RESPONSAVEL(id_responsavel),
    CONSTRAINT fk_oportunidade_instituicao
        FOREIGN KEY (id_instituicao) REFERENCES INSTITUICAO(id_instituicao),
    CONSTRAINT fk_oportunidade_tipo
        FOREIGN KEY (id_tipo_oportunidade)
        REFERENCES TIPO_OPORTUNIDADE(id_tipo_oportunidade)
) ENGINE=InnoDB;

-- ============================================================
-- 4. CANDIDATURAS
-- ============================================================

CREATE TABLE IF NOT EXISTS CANDIDATURA (
    id_candidatura INT AUTO_INCREMENT PRIMARY KEY,
    id_voluntario INT NOT NULL,
    id_oportunidade INT NOT NULL,
    data_candidatura DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) NOT NULL,
    observacao TEXT NULL,
    CONSTRAINT uq_candidatura_voluntario_oportunidade
        UNIQUE (id_voluntario, id_oportunidade),
    CONSTRAINT fk_candidatura_voluntario
        FOREIGN KEY (id_voluntario) REFERENCES VOLUNTARIO(id_voluntario),
    CONSTRAINT fk_candidatura_oportunidade
        FOREIGN KEY (id_oportunidade) REFERENCES OPORTUNIDADE(id_oportunidade)
) ENGINE=InnoDB;

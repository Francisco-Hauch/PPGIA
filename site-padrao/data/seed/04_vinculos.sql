-- Trajetória: para mudar de nível, preencha ano_saida do vínculo atual e crie um novo.
-- (id, pesquisador_id, nivel, ano_entrada, ano_saida, descricao_pt, descricao_en)
INSERT INTO vinculos VALUES
 (1, 1, 'coordenacao', 2015, NULL, NULL, NULL),
 (2, 2, 'doutorado', 2023, NULL, NULL, NULL),
 (3, 3, 'doutorado', 2024, NULL, NULL, NULL),
 (4, 4, 'doutorado', 2025, NULL, NULL, NULL),
 (5, 5, 'pibic', 2022, 2023, 'Iniciação científica em visão computacional, orientada por [Coordenação].', 'Undergraduate research in computer vision, advised by [Coordinator].'),
 (6, 5, 'mestrado', 2024, NULL, 'Pesquisa em teleoperação com latência variável. Projeto Teleoperação.', 'Research on teleoperation under variable latency. Teleoperation project.'),
 (7, 6, 'mestrado', 2024, NULL, 'Pesquisa em teleoperação com retorno háptico.', 'Research on teleoperation with haptic feedback.'),
 (8, 7, 'mestrado', 2025, NULL, NULL, NULL),
 (9, 8, 'mestrado', 2025, NULL, NULL, NULL),
 (10, 9, 'pibic', 2025, NULL, NULL, NULL),
 (11, 10, 'pibic', 2026, NULL, NULL, NULL),
 (12, 11, 'pibic', 2026, NULL, NULL, NULL),
 (13, 12, 'pibic', 2026, NULL, NULL, NULL),
 (14, 13, 'pibic', 2020, 2021, NULL, NULL),
 (15, 13, 'mestrado', 2022, 2023, NULL, NULL),
 (16, 14, 'mestrado', 2021, 2023, NULL, NULL),
 (17, 15, 'pibic', 2022, 2023, NULL, NULL),
 (18, 16, 'colaborador', 2024, NULL, NULL, NULL),
 (19, 17, 'colaborador', 2024, NULL, NULL, NULL),
 (20, 18, 'colaborador', 2023, NULL, NULL, NULL),
 (21, 19, 'colaborador', 2023, NULL, NULL, NULL);

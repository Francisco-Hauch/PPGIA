-- autores: como aparecem na citação. Ligue os membros do grupo em publicacao_pesquisadores (na ordem de autoria).
-- (id, slug, titulo, autores, veiculo, ano, tipo, resumo_pt, resumo_en, doi, url_pdf, url_codigo, bibtex, projeto_id)
INSERT INTO publicacoes VALUES
 (1, 'teleoperacao-latencia-variavel-2026', 'Teleoperação de braços robóticos sob latência variável', 'Leo Exemplo, Eduardo Exemplo, [Coordenação], Coautor Externo', 'Revista Brasileira de Robótica', 2026, 'periodico',
  'Quando a rede atrasa, o operador vê o robô no passado e o café vai parar no chão. Este trabalho propõe um controlador que prevê o movimento do braço durante o atraso e reduz pela metade a quantidade de café derramado. [Resumo real da publicação, em português e inglês.]',
  'When the network lags, the operator sees the robot in the past and the coffee ends up on the floor. This work proposes a controller that predicts the arm''s motion during the delay and halves the amount of spilled coffee. [Real abstract, in Portuguese and English.]',
  '10.0000/exemplo.2026', 'https://example.org/exemplo2026.pdf', 'https://github.com/[org]/teleop-latencia', NULL, 1),
 (2, 'drone-le-lombadas-2026', 'Um drone que lê lombadas: detecção de livros em estantes', 'Ciclana Exemplo, Fulano Exemplo', 'Anais do Congresso de Visão', 2026, 'conferencia', NULL, NULL, '10.0000/exemplo.2026b', NULL, NULL, NULL, 2),
 (3, 'controle-compartilhado-haptico-2025', 'Controle compartilhado para teleoperação com retorno háptico', 'Eduardo Exemplo, Leo Exemplo, [Coordenação]', 'Workshop de Robótica Aplicada', 2025, 'conferencia', NULL, NULL, '10.0000/exemplo.2025', 'https://example.org/exemplo2025.pdf', 'https://github.com/[org]/teleop-haptico', NULL, 1),
 (4, 'mapeamento-canecas-2025', 'Mapeamento de canecas em ambientes acadêmicos desorganizados', 'Fulana Exemplo, Beltrano Exemplo', 'Revista de Navegação Autônoma', 2025, 'periodico', NULL, NULL, '10.0000/exemplo.2025b', 'https://example.org/canecas.pdf', 'https://github.com/[org]/cata-canecas-slam', NULL, 3),
 (5, 'robos-moveis-laboratorios-2024', 'Robôs móveis em laboratórios pequenos: um estudo de caso', 'Beltrano Exemplo, [Coordenação]', 'Dissertação de Mestrado, [Universidade]', 2024, 'dissertacao', NULL, NULL, NULL, 'https://example.org/dissertacao.pdf', NULL, NULL, 3),
 (6, 'quanto-cafe-robo-2024', 'Quanto café um robô consegue servir sem derramar?', 'Leo Exemplo, Eduardo Exemplo', 'Simpósio de Robótica Doméstica', 2024, 'conferencia', NULL, NULL, NULL, NULL, NULL, NULL, 1),
 (7, 'contando-livros-2023', 'Contando livros em estantes com visão computacional', 'Leo Exemplo, [Coordenação]', 'Relatório final de PIBIC, [Universidade]', 2023, 'tcc', NULL, NULL, NULL, NULL, NULL, NULL, NULL);

INSERT INTO publicacao_pesquisadores VALUES
 (1, 5), (1, 6), (1, 1),
 (2, 17), (2, 16),
 (3, 6), (3, 5), (3, 1),
 (4, 19), (4, 18),
 (5, 18), (5, 1),
 (6, 5), (6, 6),
 (7, 5), (7, 1);

-- (id, slug, titulo_pt, titulo_en, resumo_pt, resumo_en, descricao_pt, descricao_en, imagem, status, linha_id, ano_inicio, destaque, ordem)
INSERT INTO projetos VALUES
 (1, 'teleoperacao', 'Teleoperação', 'Teleoperation',
  'Braço robótico controlado à distância. Já serve café, mas ainda derrama metade.',
  'A robotic arm controlled from afar. It already serves coffee, but still spills half of it.',
  'O projeto estuda como controlar um robô a distância quando a rede atrasa de forma imprevisível. A página reúne os artigos, o código de cada aluno e os dados gerados. [Descrição real do projeto, em português e inglês.]',
  'The project studies how to control a robot remotely when the network lags unpredictably. This page gathers the papers, each student''s code and the data produced. [Real project description, in Portuguese and English.]',
  'img/projetos/teleoperacao.svg', 'andamento', 1, 2024, 1, 1),
 (2, 'drone-bibliotecario', 'Drone Bibliotecário', 'Librarian Drone',
  'Voa entre as estantes procurando o artigo que você esqueceu de citar.',
  'Flies between shelves looking for the paper you forgot to cite.',
  'Um drone que voa entre as estantes procurando aquele artigo que você esqueceu de citar. Entrega o PDF e já traz o BibTeX.',
  'A drone that flies between shelves looking for the paper you forgot to cite. It delivers the PDF with the BibTeX attached.',
  'img/projetos/drone-bibliotecario.svg', 'andamento', 2, 2025, 1, 2),
 (3, 'robo-cata-canecas', 'Robô Cata-Canecas', 'Mug-Finder Robot',
  'Mapeia o laboratório com laser e acha a caneca perdida da coordenação.',
  'Maps the lab with a laser and finds the coordinator''s lost mug.',
  'Um robô móvel que mapeia o laboratório inteiro com laser e sempre encontra a caneca perdida da coordenação.',
  'A mobile robot that maps the whole lab with a laser and always finds the coordinator''s lost mug.',
  'img/projetos/robo-cata-canecas.svg', 'concluido', 3, 2023, 1, 3),
 (4, 'projeto-4', '[Projeto 4]', '[Project 4]', '[Resumo do projeto em uma ou duas frases.]', '[Project summary in one or two sentences.]', NULL, NULL, NULL, 'andamento', 1, 2026, 0, 4),
 (5, 'projeto-5', '[Projeto 5]', '[Project 5]', '[Resumo do projeto em uma ou duas frases.]', '[Project summary in one or two sentences.]', NULL, NULL, NULL, 'andamento', 2, 2026, 0, 5),
 (6, 'projeto-6', '[Projeto 6]', '[Project 6]', '[Resumo do projeto em uma ou duas frases.]', '[Project summary in one or two sentences.]', NULL, NULL, NULL, 'concluido', 3, 2022, 0, 6);

INSERT INTO projeto_pesquisadores VALUES
 (1, 1, 'Orientação', 'Advisor'), (1, 5, 'Mestrado · autor', 'Master''s · author'), (1, 6, 'Mestrado · autor', 'Master''s · author'),
 (2, 16, 'Autor', 'Author'), (2, 17, 'Autora', 'Author'),
 (3, 18, 'Autor', 'Author'), (3, 19, 'Autora', 'Author');

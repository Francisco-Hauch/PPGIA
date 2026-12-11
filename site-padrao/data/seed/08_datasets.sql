-- exemplo = 1 mostra o selo "exemplo".
-- (id, slug, nome, descricao_pt, descricao_en, url_download, url_repo, licenca, formato, tamanho, ano, projeto_id, exemplo)
INSERT INTO datasets VALUES
 (1, 'dataset-edvaldo-luiz', '[Nome do dataset]', 'Primeiro dataset do grupo, de Edvaldo e Luiz. [Descrição real: o que contém, como foi coletado e para que serve.]', 'The group''s first dataset, by Edvaldo and Luiz. [Real description: contents, how it was collected and what it is for.]', 'https://example.org/dataset.zip', 'https://github.com/[org]/dataset', 'CC BY 4.0', '[formato]', '[tamanho]', 2026, 1, 0),
 (2, 'trajetorias-drone-bibliotecario', 'Trajetórias do Drone Bibliotecário', 'Mil voos entre estantes, com a posição de cada livro encontrado. Inclui os que o drone derrubou.', 'A thousand flights between shelves, with the position of every book found. Includes the ones the drone knocked over.', 'https://example.org/drone.zip', 'https://github.com/[org]/drone-dataset', 'CC BY-NC 4.0', 'CSV', '2,3 GB', 2026, 2, 1),
 (3, 'mapas-cata-canecas', 'Mapas do Robô Cata-Canecas', 'Nuvens de pontos do laboratório em 40 dias, com a localização de todas as canecas perdidas.', 'Point clouds of the lab over 40 days, with the location of every lost mug.', 'https://example.org/canecas.zip', 'https://github.com/[org]/canecas-dataset', 'CC BY 4.0', 'PCD', '8,1 GB', 2025, 3, 1);

INSERT INTO dataset_pesquisadores VALUES (1, 7), (1, 9), (2, 16), (2, 17), (3, 18), (3, 19);

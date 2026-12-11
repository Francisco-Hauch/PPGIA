-- (id, slug, titulo_pt, titulo_en, resumo_pt, resumo_en, descricao_pt, descricao_en, imagem, status, linha_id, ano_inicio, destaque, ordem)
-- descricao_* é Markdown.
INSERT INTO projetos VALUES
 (1, 'seguranca-teleoperacao-mineracao',
  'Percepção e segurança na teleoperação de equipamentos de mineração',
  'Perception and safety in the teleoperation of mining equipment',
  'Desenvolvimento de soluções em visão computacional e robótica aplicada à mineração para aumentar a segurança de operações remotas em equipamentos de grande porte.',
  'Computer vision and robotics solutions for mining that make remote operation of heavy equipment safer.',
  '*Sistemas de percepção de ambiente voltados a equipamentos de grande porte operados remotamente, com a finalidade de prevenção de acidentes e auxílio ao operador.*

Projeto desenvolvido em parceria entre a Pontifícia Universidade Católica do Paraná (PUCPR) e a empresa Teleop Technologies Ltda., no âmbito do Programa CNPq MAI/DAI (Chamada 009/2024), com foco no desenvolvimento de soluções em visão computacional e robótica aplicada à mineração, visando aumentar a segurança de operações remotas em equipamentos de grande porte.

**Frentes de pesquisa**

- Percepção 3D do ambiente para prevenção de acidentes.
- Monitoramento do operador por meio de visão computacional, para assegurar conformidade com normas de segurança.
- Algoritmos de inteligência artificial para navegação, mapeamento e detecção de comportamentos de risco.

O projeto prevê a participação de bolsistas de mestrado e iniciação tecnológica, com resultados em forma de relatórios técnicos, artigos científicos, dissertações, sistemas de percepção aplicados e transferência tecnológica.

**Subprojeto: detecção de uso de celular.** Sistema inteligente para detectar o uso de telefones celulares em ambientes de mineração, contribuindo para o monitoramento da conformidade com normas de segurança.

- **Instituições:** PUCPR e Teleop Technologies Ltda.
- **Programa:** CNPq MAI/DAI (Chamada 009/2024)
- **Período:** 15/01/2025 a 14/01/2027',
  '*Environment perception systems for large remotely operated equipment, to prevent accidents and assist the operator.*

A partnership between the Pontifical Catholic University of Paraná (PUCPR) and Teleop Technologies Ltda., under the CNPq MAI/DAI program (Call 009/2024), developing computer vision and robotics solutions for mining that make remote operation of heavy equipment safer.

**Research fronts**

- 3D perception of the environment to prevent accidents.
- Operator monitoring with computer vision, to ensure compliance with safety rules.
- Artificial intelligence algorithms for navigation, mapping and detection of risky behaviour.

The project includes master''s and technological initiation scholarship holders, with results in technical reports, papers, dissertations, applied perception systems and technology transfer.

**Sub-project: mobile phone detection.** An intelligent system that detects mobile phone use in mining environments, helping to monitor compliance with safety rules.

- **Institutions:** PUCPR and Teleop Technologies Ltda.
- **Program:** CNPq MAI/DAI (Call 009/2024)
- **Period:** 15 Jan 2025 to 14 Jan 2027',
  'img/projetos/teleop-arquitetura.png', 'andamento', 1, 2025, 1, 1),
 (2, 'sistemas-ciberfisicos',
  'Sistemas ciberfísicos para agricultura, indústria e cidades inteligentes',
  'Cyber-physical systems for agriculture, industry and smart cities',
  'Estudo e desenvolvimento de técnicas de sensoriamento e robótica móvel para digitalizar e interagir com o mundo real em aplicações de agricultura, indústria e cidades inteligentes.',
  'Sensing and mobile robotics techniques to digitize and interact with the real world in agriculture, industry and smart cities.',
  'A computação modificou e continua modificando a sociedade de diferentes formas. Deixamos de utilizar papel e caneta para termos sistemas computacionais complexos capazes de armazenar e manipular dados. Hoje vivemos a era da IA, em que sistemas inteligentes complexos são capazes de tomar decisões. O próximo grande salto da computação pode ser visto na digitalização e na interação com o mundo real, por meio de sensores inteligentes e robôs móveis.

Setores como indústria, agricultura e cidades estão se beneficiando da aplicação de técnicas computacionais modernas aliadas a hardwares cada vez menores e mais potentes, em sua grande maioria aplicadas à otimização de processos. Em fábricas, temos robôs autônomos trabalhando em parceria com humanos; na agricultura de precisão, drones capazes de identificar ervas daninhas e aplicar inseticida somente nas áreas desejadas; em cidades inteligentes, transportes que se conectam com terminais e trocam informações como a quantidade de passageiros.

Essas tecnologias são possíveis graças à junção de diferentes áreas. Este projeto visa estudar e desenvolver técnicas de sensoriamento e robótica móvel (sistemas ciberfísicos) aplicadas a agricultura, indústria e cidades.

**Frentes de pesquisa**

- Robótica móvel.
- Sensoriamento por imagem e nuvem de pontos.
- Inteligência artificial e aprendizagem de máquina aplicadas a dados de sensores.
- Controle inteligente (reconhecimento de padrões, visão computacional, sistemas fuzzy).
- Comunicação: IoT, 4G, 5G e protocolos de comunicação.

**Subprojeto: percepção para veículos autônomos.** Sistema de fusão multissensores baseado em YOLO e LiDAR para detecção de objetos, rastreamento de movimento e previsão de trajetórias.',
  'Computing has changed, and keeps changing, society in many ways. We moved from pen and paper to complex systems that store and process data, and today we live in the age of AI, where intelligent systems make decisions. The next big leap is the digitization of, and interaction with, the real world through smart sensors and mobile robots.

Industry, agriculture and cities benefit from modern computing combined with ever smaller and more powerful hardware, mostly to optimize processes. In factories, autonomous robots work alongside people; in precision agriculture, drones spot weeds and spray only where needed; in smart cities, vehicles talk to terminals and share data such as passenger counts.

These technologies come from combining several fields. This project studies and develops sensing and mobile robotics techniques (cyber-physical systems) for agriculture, industry and cities.

**Research fronts**

- Mobile robotics.
- Sensing with images and point clouds.
- Artificial intelligence and machine learning on sensor data.
- Intelligent control (pattern recognition, computer vision, fuzzy systems).
- Communication: IoT, 4G, 5G and communication protocols.

**Sub-project: perception for autonomous vehicles.** A YOLO and LiDAR multi-sensor fusion system for object detection, motion tracking and trajectory prediction.',
  'img/projetos/cps-predicao-trajetoria.jpg', 'andamento', 1, NULL, 1, 2);

-- (projeto_id, pesquisador_id, papel_pt, papel_en) — papel NULL: o site mostra só o nível.
INSERT INTO projeto_pesquisadores VALUES
 (1, 1, NULL, NULL), (1, 2, NULL, NULL), (1, 12, NULL, NULL), (1, 14, NULL, NULL),
 (2, 1, NULL, NULL), (2, 2, NULL, NULL), (2, 9, NULL, NULL), (2, 16, NULL, NULL), (2, 13, NULL, NULL);

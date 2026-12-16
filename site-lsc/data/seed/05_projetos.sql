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

**Subprojeto: detecção de uso de celular.** Sistema inteligente para detectar o uso de telefones celulares em ambientes de mineração, contribuindo para o monitoramento da conformidade com normas de segurança. O sistema integra quatro validações — postura, posição das mãos, presença do operador e uso de celular — com alertas hierarquizados por risco. Como detectores genéricos falhavam no celular (F1 de 0,03), as cinco variantes do YOLO11 foram retreinadas em 2.879 imagens do domínio com validação cruzada de 5 dobras: todas passaram de 95% de mAP@0,5, e a YOLO11-Nano foi a escolhida (415 FPS, 4,2 MB). O sistema integrado chega a 87% de acurácia.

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

**Sub-project: mobile phone detection.** An intelligent system that detects mobile phone use in mining environments, helping to monitor compliance with safety rules. The system combines four checks — posture, hand position, operator presence and phone use — with risk-ranked alerts. Since off-the-shelf detectors failed on phones (F1 of 0.03), all five YOLO11 variants were retrained on 2,879 domain images with 5-fold cross-validation: all exceeded 95% mAP@0.5, and YOLO11-Nano was chosen (415 FPS, 4.2 MB). The integrated system reaches 87% accuracy.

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
  'img/projetos/cps-predicao-trajetoria.jpg', 'andamento', 1, NULL, 1, 2),
 (3, 'robo-movel-livox',
  'Robô móvel diferencial com LiDAR 3D Livox Mid-360',
  'Differential mobile robot with a Livox Mid-360 3D LiDAR',
  'Base de robô móvel com rodas de hoverboard, LiDAR 3D Livox Mid-360 e Intel NUC, que se localiza com FAST-LIO sem precisar mapear o ambiente antes de andar.',
  'A mobile robot base with hoverboard wheels, a Livox Mid-360 3D LiDAR and an Intel NUC, localized with FAST-LIO without mapping the environment first.',
  '*Robô móvel diferencial — duas rodas de hoverboard na frente e roda boba atrás — com LiDAR 3D Livox Mid-360 e computador Intel NUC.*

Projeto PIBIT de pesquisa documentada com rigor: cada decisão de arquitetura fica registrada, com diário de trabalho e bibliografia que servem de material para artigo.

**Arquitetura**

- **Tração:** `ros2_control` falando serial direto com a placa de hoverboard, sem microcontrolador no meio, e `diff_drive_controller`.
- **Localização:** Livox Mid-360 com **FAST-LIO**, publicando odometria. Sem scan 2D, sem mapa prévio e sem AMCL: o ambiente não precisa ser mapeado antes de o robô andar.
- **Interface humana:** GUI web (Flask) com mapa, teleoperação, rotas e métricas, herdada do primeiro robô do laboratório.

**Movimentação.** O próximo passo é escrever a movimentação do zero, publicando velocidades em unidades SI reais direto no controlador, sem escada de ganhos entre nós. A geometria pede cuidado: tração dianteira com roda boba traseira é instável em rumo, porque a traseira só acompanha por arrasto.

**Origem.** O projeto nasceu do robô 1 do laboratório (skid-steer de 4 rodas com LiDAR 2D) e herdou dele o histórico e parte das decisões.

**Situação:** base de pé (tração e localização verificadas em hardware); movimentação em desenvolvimento.',
  '*A differential mobile robot — two hoverboard wheels at the front and a caster at the back — with a Livox Mid-360 3D LiDAR and an Intel NUC computer.*

A PIBIT project with carefully documented research: every architecture decision is recorded, alongside a work log and a bibliography that feed a paper.

**Architecture**

- **Drive:** `ros2_control` talking serial directly to the hoverboard board, with no microcontroller in between, plus `diff_drive_controller`.
- **Localization:** Livox Mid-360 with **FAST-LIO**, publishing odometry. No 2D scan, no prior map and no AMCL: the environment does not need to be mapped before the robot moves.
- **Human interface:** a web GUI (Flask) with map, teleoperation, routes and metrics, inherited from the laboratory''s first robot.

**Motion.** The next step is writing motion control from scratch, publishing velocities in real SI units straight to the controller, with no chain of gains between nodes. The geometry needs care: front drive with a rear caster is unstable in heading, because the rear only follows by drag.

**Origin.** The project grew out of the laboratory''s robot 1 (a four-wheel skid-steer with a 2D LiDAR) and inherited its history and some of its decisions.

**Status:** the base is up (drive and localization verified on hardware); motion control is in progress.',
  NULL, 'andamento', 1, 2026, 0, 3),
 (4, 'lora-lab',
  'lora-lab: simulador de enlace LoRa para comando de robô móvel',
  'lora-lab: LoRa link simulator for commanding a mobile robot',
  'Simulador de um robô móvel comandado por um enlace LoRa ponto a ponto, feito para apoiar a escolha de hardware (SX1276 × SX1262, SF, largura de banda, repetidor, gateway) com modelo de rádio baseado em datasheets e normas.',
  'A simulator of a mobile robot commanded over a point-to-point LoRa link, built to guide hardware choices (SX1276 × SX1262, SF, bandwidth, repeater, gateway) with a radio model based on datasheets and standards.',
  '*Simulador de um robô móvel comandado por um enlace LoRa ponto a ponto (uma base e um robô).*

O objetivo é apoiar a **escolha de hardware**: SX1276 × SX1262, fator de espalhamento (SF), largura de banda de 125 × 500 kHz, uso de repetidor ou gateway. Por isso o modelo do rádio segue datasheets e normas, e tudo o que não tem fonte é marcado como **estimativa**, a calibrar com medições reais.

**O que o simulador modela**

- Time-on-air, canal com sombreamento, receptor, rádio half-duplex, colisões e perfis de hardware.
- O robô: cinemática, comandos (STOP, GOTO, VEL, PING, STATUS), heartbeat, failsafe e ACK com retransmissão.
- Um protocolo binário compacto, de 2 a 12 bytes por mensagem.
- Interface gráfica com o mapa em metros, o pacote "no ar" e os logs da base e do robô, com RSSI, SNR e margem de enlace.

**Experimentos em lote**

- **Alcance:** entrega e cobertura × distância para SF 7–12, BW 125/500 kHz, os dois chips e diferentes números de paredes e andares, em dois modelos de canal (multiparede e ITU de escritório).
- **STOP:** tempo até o robô executar a parada, com e sem telemetria concorrente e ACK, em 1000 repetições por cenário.
- **Ocupação do canal** e quedas de enlace por SF × BW.
- **Recomendação de hardware** gerada a partir dos três, com análise de sensibilidade de cada estimativa.

Com os requisitos provisórios do 3º andar (50 m, 6 paredes, ±2 andares, STOP p99 ≤ 1 s), SF7 com 500 kHz atende nos valores estimados. A estimativa que mais pesa é a **perda por parede**, a primeira a ser medida no laboratório.

**Medição em placas reais.** Sketches Arduino de transmissor e receptor (RadioLib) para TTGO LoRa32 V2.1, Heltec V2 e Heltec V3 medem RSSI, SNR e perdas, e conferem o time-on-air contra o do simulador. O trabalho também considera a regulamentação da Anatel para a faixa de 915 MHz.',
  '*A simulator of a mobile robot commanded over a point-to-point LoRa link (one base and one robot).*

The goal is to guide **hardware choices**: SX1276 × SX1262, spreading factor (SF), 125 × 500 kHz bandwidth, repeater or gateway. That is why the radio model follows datasheets and standards, and anything without a source is marked as an **estimate**, to be calibrated with real measurements.

**What the simulator models**

- Time-on-air, a shadowing channel, the receiver, a half-duplex radio, collisions and hardware profiles.
- The robot: kinematics, commands (STOP, GOTO, VEL, PING, STATUS), heartbeat, failsafe and ACK with retransmission.
- A compact binary protocol, 2 to 12 bytes per message.
- A graphical interface with the map in metres, the packet "on air" and the base and robot logs, with RSSI, SNR and link margin.

**Batch experiments**

- **Range:** delivery and coverage × distance for SF 7–12, 125/500 kHz bandwidth, both chips and different numbers of walls and floors, under two channel models (multi-wall and ITU indoor office).
- **STOP:** time until the robot actually stops, with and without concurrent telemetry and ACK, over 1000 runs per scenario.
- **Channel occupancy** and link drops by SF × BW.
- **Hardware recommendation** built from the three, with a sensitivity analysis of every estimate.

With the provisional requirements of the 3rd floor (50 m, 6 walls, ±2 floors, STOP p99 ≤ 1 s), SF7 at 500 kHz meets them with the estimated values. The estimate that matters most is the **per-wall loss**, the first one to measure in the laboratory.

**Measurements on real boards.** Arduino transmitter and receiver sketches (RadioLib) for TTGO LoRa32 V2.1, Heltec V2 and Heltec V3 measure RSSI, SNR and losses, and check the time-on-air against the simulator. The work also takes into account Anatel''s rules for the 915 MHz band.',
  NULL, 'andamento', 3, 2026, 0, 4);

-- (projeto_id, pesquisador_id, papel_pt, papel_en) — papel NULL: o site mostra só o nível.
INSERT INTO projeto_pesquisadores VALUES
 (1, 1, NULL, NULL), (1, 2, NULL, NULL), (1, 12, NULL, NULL), (1, 14, NULL, NULL),
 (2, 1, NULL, NULL), (2, 2, NULL, NULL), (2, 9, NULL, NULL), (2, 16, NULL, NULL), (2, 13, NULL, NULL);

-- (id, slug, nome, titulo_pt, titulo_en, descricao_pt, descricao_en, url, docs_url, tipo, linguagem, licenca, projeto_id, pesquisador_id)
-- Repositórios públicos da organização github.com/PPGIA-Sistemas-Ciberfisicos.
INSERT INTO repositorios VALUES
 (1, 'vision-based-operator-monitoring', 'vision-based-operator-monitoring', 'Monitoramento do operador por visão', 'Vision-based operator monitoring',
  'Código do artigo de detecção de uso de celular para a segurança na teleoperação de mineração.', 'Code for the paper on mobile phone detection for mining teleoperation safety.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/vision-based-operator-monitoring', NULL, 'codigo_artigo', 'Python', NULL, 1, 12),
 (2, 'tello-ros2', 'tello-ros2', 'Driver ROS 2 para drones Tello', 'ROS 2 driver for Tello drones',
  'Driver ROS 2 para controlar e ler sensores dos drones DJI Tello.', 'ROS 2 driver to control DJI Tello drones and read their sensors.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/tello-ros2', NULL, 'ferramenta', 'C++', NULL, NULL, NULL),
 (3, 'ros2-shared', 'ros2_shared', 'Utilitários compartilhados para ROS 2', 'Shared ROS 2 utilities',
  'Utilitários compartilhados entre os pacotes ROS 2 do laboratório.', 'Utilities shared by the laboratory''s ROS 2 packages.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/ros2_shared', NULL, 'ferramenta', NULL, 'BSD-3-Clause', NULL, NULL),
 (4, 'ros2-ultralytics-yolo', 'ros2_ultralytics_yolo', 'YOLO (Ultralytics) no ROS 2', 'YOLO (Ultralytics) on ROS 2',
  'Integração dos detectores YOLO da Ultralytics com o ROS 2.', 'Integration of Ultralytics YOLO detectors with ROS 2.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/ros2_ultralytics_yolo', NULL, 'ferramenta', NULL, NULL, NULL, NULL),
 (5, 'ros2-humble-mediapipe', 'ros2_humble_mediapipe', 'MediaPipe no ROS 2 Humble', 'MediaPipe on ROS 2 Humble',
  'Pacote que converte o Google MediaPipe para o ROS 2 Humble: basta baixar e usar, sem converter o MediaPipe em tópicos ROS em cada aplicação.', 'Package that brings Google MediaPipe to ROS 2 Humble, ready to use without turning MediaPipe into ROS topics in every application.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/ros2_humble_mediapipe', NULL, 'ferramenta', NULL, NULL, NULL, NULL),
 (6, 'gazebo-gz-to-ros2-simples', 'gazebo_gz_to_ros2_simples', 'Ponte simples Gazebo → ROS 2', 'Simple Gazebo → ROS 2 bridge',
  'Exemplo simples de ligação entre o simulador Gazebo (gz) e o ROS 2.', 'A simple example connecting the Gazebo (gz) simulator to ROS 2.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/gazebo_gz_to_ros2_simples', NULL, 'guia', 'Python', NULL, NULL, NULL),
 (7, 'livox-insta360-bag-creator', 'livox_insta360_bag_creator', 'Gravação de bags Livox + Insta360', 'Livox + Insta360 bag recording',
  'Ambiente Docker para criar bags com o LiDAR Livox MID-360 e a câmera Insta360 X5.', 'Docker setup to record bags with the Livox MID-360 LiDAR and the Insta360 X5 camera.',
  'https://github.com/PPGIA-Sistemas-Ciberfisicos/livox_insta360_bag_creator', NULL, 'ferramenta', 'Dockerfile', NULL, NULL, NULL);

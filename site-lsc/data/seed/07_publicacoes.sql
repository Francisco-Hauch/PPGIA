-- (id, slug, titulo, autores, veiculo, ano, tipo, resumo_pt, resumo_en, doi, url_pdf, url_codigo, bibtex, projeto_id)
-- Autores e páginas conferidos no Crossref pelo DOI.
INSERT INTO publicacoes VALUES
 (1, 'mobile-phone-detection-mining-2026', 'Mobile Phone Detection for Mining Teleoperation Safety',
  'Eduardo Lamy Lopes, Marcelo Eduardo Pellenz, Marco Antonio Simões Teixeira',
  'Recent Trends and Challenges in Information Systems and Technologies (Lecture Notes in Networks and Systems)', 2026, 'capitulo',
  'Sistema inteligente para detectar o uso de telefones celulares em ambientes de mineração, contribuindo para o monitoramento da conformidade com normas de segurança.',
  'An intelligent system that detects mobile phone use in mining environments, helping to monitor compliance with safety rules.',
  '10.1007/978-3-032-32023-0_50', NULL, 'https://github.com/PPGIA-Sistemas-Ciberfisicos/vision-based-operator-monitoring',
  '@incollection{lopes2026mobile,
  author={Lopes, Eduardo Lamy and Pellenz, Marcelo Eduardo and Teixeira, Marco Antonio Simões},
  title={Mobile Phone Detection for Mining Teleoperation Safety},
  booktitle={Recent Trends and Challenges in Information Systems and Technologies},
  series={Lecture Notes in Networks and Systems},
  publisher={Springer Nature Switzerland},
  pages={615--625},
  year={2026},
  doi={10.1007/978-3-032-32023-0_50}
}', 1),
 (2, 'perception-autonomous-vehicles-2025', 'Perception System for Autonomous Vehicles: Object Detection, Motion Tracking, and Future Position Prediction',
  'Gustavo Andreas Günther, Pedro Henrique Almeida da Cruz, João Pedro Barcelos de Assis, Carlos N. Silla, Marcelo Eduardo Pellenz, Marco Antonio Simões Teixeira',
  '2025 IEEE International Conference on Industrial Technology (ICIT)', 2025, 'conferencia',
  'Sistema de fusão multissensores baseado em YOLO e LiDAR para detecção de objetos, rastreamento de movimento e previsão de trajetórias em veículos autônomos.',
  'A YOLO and LiDAR multi-sensor fusion system for object detection, motion tracking and trajectory prediction in autonomous vehicles.',
  '10.1109/ICIT63637.2025.10965297', NULL, NULL,
  '@INPROCEEDINGS{10965297,
  author={Günther, Gustavo Andreas and Almeida da Cruz, Pedro Henrique and Barcelos de Assis, João Pedro and Silla, Carlos N. and Pellenz, Marcelo Eduardo and Teixeira, Marco Antonio Simões},
  booktitle={2025 IEEE International Conference on Industrial Technology (ICIT)},
  title={Perception System for Autonomous Vehicles: Object Detection, Motion Tracking, and Future Position Prediction},
  pages={1--6},
  year={2025},
  doi={10.1109/ICIT63637.2025.10965297}
}', 2);

-- Membros do grupo entre os autores, na ordem do artigo.
INSERT INTO publicacao_pesquisadores VALUES
 (1, 12), (1, 1), (1, 2),
 (2, 9), (2, 16), (2, 13), (2, 1), (2, 2);

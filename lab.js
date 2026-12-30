const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const root='https://sites.google.com/view/retinaworld/';
const scholar='https://scholar.google.com/citations?hl=ko&user=TGwUWhMAAAAJ&view_op=list_works&sortby=pubdate';
const names={home:'내 연구실',members:'구성원',research:'연구 분야',publication:'논문',blog:'망막 블로그',resources:'학습자료',link:'관련 링크',contact:'연락처',search:'검색',help:'도움말'};
const sections=['home','members','research','publication','blog','resources','link','contact'];
const tutorials=[
 {title:'Heidelberg SPECTRALIS OCT 실습서',icon:'oct',
  description:'OCT 단면 영상에서 망막의 층별 구조를 살펴봅니다.',
  url:'https://retina-oct-lab-kr.lilaccashew.chatgpt.site'},
 {title:'IHC · Fiji/ImageJ 형광 정량 실습',icon:'ihc',
  description:'DAPI, GFP, RFP 채널을 구분하고 관심 영역(ROI)을 지정해 형광 신호를 정량합니다.',
  url:'https://fiji-microscopy-lab-726.lilaccashew.chatgpt.site'}
];
const topics=[
 ['vision','인공시각','Artificial Vision','망막의 신호를 어떻게 재현할 수 있을까요?','망막은 빛을 감지하고 주변과의 밝기 차이를 계산해 뇌로 보냅니다. 이 과정에서 여러 종류의 신경세포가 어떻게 신호를 주고받는지 분석합니다. 망막 회로를 수학적으로 모사해 시각 회복에 쓰일 영상 처리 알고리즘을 연구합니다.'],
 ['fish','대안동물모델','Alternative Animal Models','망막은 나이가 들면서 어떻게 달라질까요?','수명이 짧은 아프리카 킬리피쉬를 통해 망막이 노화하는 과정을 관찰합니다. 나이에 따라 망막 세포가 어떻게 변하는지 살펴보고 나이관련황반변성과 같은 퇴행성 질환의 원인을 연구합니다.'],
 ['ai','인공지능','Artificial Intelligence','망막 영상으로 치료 후 변화를 예측할 수 있을까요?','빛간섭단층촬영(OCT) 영상에서 망막의 구조와 변화를 정량화하고, 치료 후 영상과 시력이 어떻게 달라질지 예측하는 방법을 연구합니다. 뇌질환의 중증도를 구분하는 단서도 망막 영상에서 찾고 있습니다.']
];
const useful=[
 ['건국대학교 의생명과학연구원','https://kibst.konkuk.ac.kr/main.do'],
 ['건국대학교병원 안과','https://www.kuh.ac.kr/medical/dept/deptDoctor.do?dept_cd=000340'],
 ['KIST 인공시각 연구실','https://imvisionlab.com/'],
 ['Google Scholar · 연구 논문',scholar],['VITA LAB · Google Sites',root+'home']
];

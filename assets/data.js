/* =========================================================
   신메뉴 랭킹 — 데이터
   기준일: 2026-12-08
   가격은 공식 공지·보도·메뉴판에서 확인된 값만 적었습니다.
   확인되지 않은 항목은 "가격 미확인"으로 표시합니다.
   ========================================================= */

const UPDATED_AT = "2026-12-08";

const THEMES = [
  {
    id: "tudoupin",
    emoji: "🍜",
    name: "투도우펀",
    chip: "투도우펀",
    desc: "인스타에서 '투도어펀'으로 검색되는 중국식 감자전분 면 요리(土豆粉). 분모자보다 얇고 탱글한 면에 마라 국물을 입혀 먹습니다.",
    note: "'투도우펀'은 대만식 두유푸딩이 아니라 감자면 요리예요. 두유푸딩은 '또우화(두화)'라는 이름으로 따로 유행 중이라 아래에 별도 테마로 담았습니다.",
    basis: "실제 방문 후기가 쌓인 순 → 1인 가격 접근성 순으로 정리했어요.",
    items: [
      {
        id: "tudoupin-1",
        rank: 1,
        brand: "형제들투도어펀",
        name: "투도우펀 오리지널 / 마라 (감자면)",
        price: "11,900원",
        priceNote: "세트 14,900~16,900원",
        verdict: "분모자보다 얇고 탱글한 감자면이 국물을 쫙 머금는, 마라탕의 사촌.",
        good: [
          "감자전분 면이 탱글하고 국물 흡수가 좋다는 후기 다수",
          "뚝배기로 나와 끝까지 따뜻하게 먹을 수 있음",
          "오리지널은 우육면 베이스, 마라는 훠궈 홍탕 느낌으로 취향이 갈림"
        ],
        caution: [
          "고수가 기본으로 들어가니 빼달라고 미리 요청",
          "마라맛은 짜고 얼얼해 음료를 함께 주문하는 편이 좋음",
          "면이 길어 같이 나오는 가위로 잘라 먹어야 함"
        ],
        forWho: "분모자·마라탕 러버, 명동·대학로 나들이",
        source: { label: "다이닝코드", url: "https://www.diningcode.com/profile.php?rid=5OLSkQ9ljVRZ" }
      },
      {
        id: "tudoupin-2",
        rank: 2,
        brand: "마라여우",
        name: "투도우펀(감자면)",
        price: "10,800원",
        verdict: "마라탕집 메뉴판에 자연스럽게 붙은 감자면, 1만원대로 부담 없이.",
        good: [
          "마라탕·마라비빔면 등 마라 라인업이 넓어 같이 주문하기 좋음",
          "신촌역 인근이라 접근성이 좋음"
        ],
        caution: [
          "투도우펀이 메인이라기보다 마라 메뉴 중 하나라 매장별 맛 편차가 있을 수 있음",
          "매운맛 조절은 주문 전에 확인"
        ],
        forWho: "신촌에서 마라탕 대신 색다른 면을 찾는 사람",
        source: { label: "다이닝코드", url: "https://www.diningcode.com/profile.php?rid=3klJMfZBQJC7" }
      },
      {
        id: "tudoupin-3",
        rank: 3,
        brand: "용용선생 논현점",
        name: "로제투도우펀",
        price: "28,900원",
        verdict: "꾸덕한 로제마라에 알스지까지 더한 술자리용 업그레이드판.",
        good: [
          "로제마라 소스 + 알스지 + 감자면 조합으로 진하고 꾸덕함",
          "홍콩 감성 인테리어에 단체석이 있어 모임에 적합"
        ],
        caution: [
          "1인 메뉴가 아닌 시즌 요리라 2~3인이 나눠 먹는 구성",
          "2만원대 후반 가격 — 혼자 먹기엔 부담"
        ],
        forWho: "여럿이 술자리, 논현·강남 모임",
        source: { label: "당근 동네업체", url: "https://www.daangn.com/kr/local-profile/%EC%9A%A9%EC%9A%A9%EC%84%A0%EC%83%9D%EB%85%BC%ED%98%84%EC%A0%90-u6418je673vd/" }
      }
    ]
  },
  {
    id: "oden",
    emoji: "🍢",
    name: "카페 오뎅탕",
    chip: "카페 오뎅탕",
    desc: "포장마차 국물이 카페 컵으로. 3,300원대 컵어묵탕이 저가 커피 프랜차이즈를 중심으로 겨울 표준이 됐습니다.",
    note: "2026년 12월 3일 메가MGC커피 전국 출시를 기점으로 카페게이트·바나커피까지 같은 가격대에 합류했어요.",
    basis: "가격 대비 구성(어묵 종류·양) → 실제 시식 후기 → 접근성 순.",
    items: [
      {
        id: "oden-1",
        rank: 1,
        brand: "메가MGC커피",
        name: "엠지씨네 컵어묵탕",
        price: "3,300원",
        priceNote: "240kcal · 나트륨 2,631mg",
        verdict: "3,300원에 어묵 5종+물떡. 커피 들고 나가듯 어묵탕 들고 나오는 시대.",
        good: [
          "삼진어묵 협업 — 치즈·매콤·야채·잡채·납작 5종에 물떡까지",
          "칼칼한 국물에 양이 넉넉해 '가성비 좋다'는 반응이 이어짐",
          "출시 전부터 SNS·커뮤니티 후기로 입소문이 난 케이스"
        ],
        caution: [
          "나트륨 2,631mg — 국물까지 다 마시면 하루 권고량을 크게 넘음",
          "물떡은 간이 덜 배 밋밋하다는 후기",
          "매장별 재고·판매 여부가 달라 앱 확인이 필요"
        ],
        forWho: "출근길 따뜻한 국물이 필요한 사람, 3천원대 간식",
        source: { label: "한국경제", url: "https://www.hankyung.com/article/202612036227i" }
      },
      {
        id: "oden-2",
        rank: 2,
        brand: "카페게이트",
        name: "게이트 오뎅탕",
        price: "3,300원",
        priceNote: "게이트 떡볶이도 3,300원",
        verdict: "도톰한 사각어묵을 꼬들하게, 진한 국물까지. 떡볶이와 세트로 딱.",
        good: [
          "도톰한 사각어묵의 씹는 맛과 진한 국물",
          "게이트 떡볶이(3,300원)·치즈 떡볶이(4,000원)와 함께 즐기기 좋음",
          "10월 출시 후 분식 라인업을 안정적으로 운영 중"
        ],
        caution: [
          "컵이 가득 차진 않아 양은 간식 수준",
          "일부 매장·키오스크에서만 판매"
        ],
        forWho: "떡볶이+오뎅탕 세트를 원하는 사람",
        source: { label: "카페게이트 공식", url: "https://cafegate.co.kr/main" }
      },
      {
        id: "oden-3",
        rank: 3,
        brand: "바나커피",
        name: "어묵탕",
        price: "3,300원",
        priceNote: "2026.12.08 출시",
        verdict: "붕어빵·호떡볼과 함께 '겨울 간식 4대장'으로 나온 신상.",
        good: [
          "팥·슈크림 붕어빵 2,400원, 호떡볼 3,400원, 미니십원빵 1,500원과 함께 진열",
          "3,300원으로 메가·카페게이트와 같은 가격대"
        ],
        caution: [
          "출시 첫날이라 아직 시식 후기가 없음",
          "매장별 판매 여부·재고 차이"
        ],
        forWho: "집 근처에 바나커피가 있는 사람, 붕어빵 같이 살 사람",
        source: { label: "바나커피 신메뉴", url: "https://www.banapresso.com/menu/new" }
      },
      {
        id: "oden-4",
        rank: 4,
        brand: "사이사이 (군자)",
        name: "오뎅탕",
        price: "가격 미확인",
        priceNote: "오뎅바 · 주류 중심",
        verdict: "통창 원테이블에 어묵 한 그릇, 군자에서 줄 서는 겨울 핫플.",
        good: [
          "오징어·치즈봉·곤약·물떡 등 건더기를 골라 먹는 재미",
          "큰 통창과 원 테이블의 공간감 — 사진이 잘 나오는 구성"
        ],
        caution: [
          "웨이팅이 필수인 매장",
          "카페가 아닌 오뎅바라 주류·안주 중심, 가격은 매장 확인"
        ],
        forWho: "군자 데이트·술자리, 겨울 감성 사진",
        source: { label: "마리끌레르 오뎅바 리스트", url: "https://www.marieclairekorea.com/culture/lifestyle/2026/11/oden-bar-2/" }
      }
    ]
  },
  {
    id: "cafe-tteok",
    emoji: "🌶️",
    name: "카페 떡볶이",
    chip: "카페 떡볶이",
    desc: "커피 프랜차이즈가 분식으로. 2026년 컴포즈 분모자 떡볶이가 2주 만에 14만 개 팔리며 '카페 분식화'가 본격화됐습니다.",
    note: "저가 커피 4사 매장이 1만 곳을 넘기면서, 음료 가격 대신 사이드로 객단가를 올리는 흐름이에요.",
    basis: "판매량·후기량 → 식감 완성도 → 가격 순.",
    items: [
      {
        id: "cafe-tteok-1",
        rank: 1,
        brand: "컴포즈커피",
        name: "쫄깃 분모자 떡볶이",
        price: "5,500원",
        priceNote: "아메리카노 세트 5,900원",
        verdict: "분모자라 안 불고 끝까지 쫄깃, 의외로 아이스 아메리카노와 찰떡.",
        good: [
          "분모자 특유의 탱글한 식감이 시간이 지나도 유지됨",
          "양념이 분모자에 잘 배고 어묵도 큼직하게 넉넉",
          "출시 2주 만에 14만 개, 일부 매장 품절"
        ],
        caution: [
          "350g 465kcal·탄수화물 106g — 간식으론 무겁고 식사론 가벼움",
          "조리 대기 10분 이상, 매장별 판매 여부 차이",
          "아이스로 세트 변경하면 추가금"
        ],
        forWho: "카페에서 가볍게 매운 간식, 분모자 러버",
        source: { label: "뉴시스", url: "https://www.newsis.com/view/NISX20260212_0003513683" }
      },
      {
        id: "cafe-tteok-2",
        rank: 2,
        brand: "메가MGC커피",
        name: "엠지씨네 마라 떡볶이",
        price: "4,400원",
        verdict: "마라향 진한 컵떡볶이. 커피컵에 담겨 나와 커피인 척 먹을 수 있음.",
        good: [
          "푸주·유부·비엔나소시지·어묵까지 마라탕 재료가 들어감",
          "국물이 넉넉하고 떡이 쫄깃하다는 후기",
          "4,400원이라는 가격"
        ],
        caution: [
          "먹을수록 짜고 얼얼해 맵찔이는 힘든 수준",
          "떡이 조금 단단하다는 후기",
          "직영점 선출시 후 가맹 확대 — 매장별 재고 차이"
        ],
        forWho: "마라 향은 좋지만 양 많은 마라탕은 부담인 사람",
        source: { label: "1코노미뉴스", url: "https://www.1conomynews.co.kr/news/articleView.html?idxno=51210" }
      },
      {
        id: "cafe-tteok-3",
        rank: 3,
        brand: "카페게이트",
        name: "게이트 떡볶이",
        price: "3,300원",
        priceNote: "치즈 떡볶이 4,000원",
        verdict: "새빨간 국물떡볶이지만 자극은 은근한 3,300원.",
        good: [
          "밀떡이 쫄깃하고 국물이 많은 전형적 국물떡볶이",
          "색에 비해 맵고 자극적이지 않아 부담이 적음",
          "오뎅탕과 같은 가격으로 세트 구성 가능"
        ],
        caution: [
          "컵이 가득 차진 않아 양은 적당한 편",
          "매장별 판매 여부 확인"
        ],
        forWho: "맵기 부담 없이 국물떡볶이를 즐기는 사람",
        source: { label: "패스오더 메뉴", url: "https://app.passorder.co.kr/normal/898849f3-cc20-4f7d-80aa-b23f5de172e3/menus" }
      },
      {
        id: "cafe-tteok-4",
        rank: 4,
        brand: "이디야커피",
        name: "소떡소떡 · 순대강정 · 떡강정",
        price: "4,300~4,800원",
        priceNote: "소떡소떡 4,800 · 순대강정 4,300 · 떡강정 4,300",
        verdict: "카페 메뉴판에 당당히 올라온 분식 3종, 달콤양념으로 균일한 맛.",
        good: [
          "소떡소떡·순대강정·떡강정·밥김말이까지 분식 라인업이 가장 넓음",
          "푸드 19종 개편으로 식사 대용 메뉴까지 확장"
        ],
        caution: [
          "전문 분식집 대비 가격이 낮지 않음",
          "조리 여부·재고가 매장마다 다를 수 있음"
        ],
        forWho: "커피와 함께 한 끼까지 해결하려는 사람",
        source: { label: "다이닝코드 메뉴", url: "https://www.diningcode.com/profile.php?rid=VC4s07d9KnUI" }
      }
    ]
  },
  {
    id: "fruit-mochi",
    emoji: "🍓",
    name: "과일 모찌",
    chip: "과일 모찌",
    desc: "찹쌀피 안에 생과일을 통째로. '제2의 두쫀쿠'로 불리며 2026년 가을부터 오픈런을 만들었습니다.",
    note: "유명 매장 기준 개당 6,000~9,000원. 편의점·카페 협업 제품은 3,700~3,900원대예요.",
    basis: "화제성·검색량 → 실제 시식 후기 → 가격 접근성 순.",
    items: [
      {
        id: "fruit-mochi-1",
        rank: 1,
        brand: "한정선",
        name: "생과일 찹쌀떡 (딸기·골드키위·홍시 등)",
        price: "3,500~6,500원",
        priceNote: "6구 세트 34,000원 · 성수 본점/서울역/백화점",
        verdict: "한지를 풀면 과일이 통째로. 반 갈라 찍는 순간이 콘텐츠가 되는 떡.",
        good: [
          "생과일을 큼직하게 넣어 단면이 화려하고 식감 대비가 뚜렷함",
          "두바이·홍시·골드키위·통귤 등 시즌 과일 라인업이 계속 바뀜",
          "한지 포장 덕에 선물용으로도 인기"
        ],
        caution: [
          "평일에도 90분~2시간 대기가 기본, 품절이 잦음",
          "생과일이라 당일 섭취가 원칙",
          "개당 3,500~6,500원으로 편의점 협업판보다 비쌈"
        ],
        forWho: "오픈런을 즐기는 디저트 덕후, 선물용 과일떡",
        source: { label: "아시아타임즈", url: "https://www.asiatime.co.kr/article/20261008500187" }
      },
      {
        id: "fruit-mochi-2",
        rank: 2,
        brand: "고디바",
        name: "생과일 모찌 (초콜릿 가나슈)",
        price: "8,500원",
        priceNote: "잠실 롯데월드몰 전용 · 하루 150개 한정",
        verdict: "벨기에 초콜릿 가나슈에 생과일을 감쌌는데, 사는 게 mission이다.",
        good: [
          "초콜릿 가나슈 + 생과일 + 찹쌀피의 진한 조합",
          "딸기·바나나 등 과일 선택에 따라 맛이 달라지는 재미"
        ],
        caution: [
          "오전 6시 30분에 현장 대기가 마감된 사례가 있을 정도로 경쟁 치열",
          "한 개 8,500원, 판매 매장이 롯데월드몰 한 곳",
          "재판매(리셀) 수요까지 생겨 구매 난이도가 높음"
        ],
        forWho: "초콜릿+과일 조합, 오픈런을 각오한 사람",
        source: { label: "DEN", url: "https://www.theden.co.kr/news/articleView.html?idxno=10009" }
      },
      {
        id: "fruit-mochi-3",
        rank: 3,
        brand: "GS25 × 한정선",
        name: "한정선 요거트 찹쌀떡 (요거트·피스타치오)",
        price: "3,900원",
        priceNote: "출시 첫날 10만 개 · 한 달 70만 개",
        verdict: "줄 서던 그 맛을 3,900원에. 요거트 크림이 꾸덕해서 놀라는 편의점 떡.",
        good: [
          "한정선 협업으로 이름값을 3천원대에 맞춤",
          "출시 한 달 만에 70만 개, GS25 퀵커머스 매출 1위",
          "피스타치오 후속까지 나와 선택지가 있음"
        ],
        caution: [
          "인기 탓에 재고 찾기가 어려움 — 앱 재고 조회 필수",
          "생과일이 들어가 유통기한이 짧음"
        ],
        forWho: "한정선을 못 먹어봤거나 줄 서기 싫은 사람",
        source: { label: "아시아타임즈", url: "https://www.asiatime.co.kr/article/20261008500187" }
      },
      {
        id: "fruit-mochi-4",
        rank: 4,
        brand: "홍만당 × CU",
        name: "요거트 찹쌀떡 (플레인·딸기)",
        price: "3,600~3,700원",
        priceNote: "플레인 3,600 · 딸기 3,700",
        verdict: "명동 원조의 요거트 크림은 산뜻한데, 떡피가 손에 붙는 건 아쉬움.",
        good: [
          "요거트 크림이 묽지 않고 꾸덕하며 느끼함이 적음",
          "플레인은 산뜻, 딸기는 단맛이 뚜렷해 취향대로 선택",
          "명동까지 가지 않고 편의점에서 만날 수 있음"
        ],
        caution: [
          "찹쌀피가 쫄깃하기보다 찐득해 손과 입천장에 붙는다는 시식 후기",
          "4천원에 가까운 가격 대비 만족도는 갈림"
        ],
        forWho: "요거트 디저트를 좋아하는 사람, 명동 원조가 궁금한 사람",
        source: { label: "위키푸디 시식", url: "https://www.wikifoodie.co.kr/news/articleView.html?idxno=15251" }
      },
      {
        id: "fruit-mochi-5",
        rank: 5,
        brand: "카시야 (연희동)",
        name: "골드키위 모찌 · 무화과 모찌",
        price: "4,000원",
        verdict: "피가 얇아 과일이 주인공. 팥 없이 과일 단맛만 보고 싶을 때.",
        good: [
          "찹쌀피가 얇고 말랑해 과일 식감이 그대로 살아남",
          "골드키위는 새콤, 무화과는 진한 단맛으로 대비가 뚜렷",
          "팥앙금이 없어 과일 본연의 맛에 집중"
        ],
        caution: [
          "두꺼운 떡피를 기대하면 아쉬울 수 있음",
          "월요일 휴무, 오후 늦게 가면 떨어질 수 있음"
        ],
        forWho: "얇은 피·과일 중심 모찌를 좋아하는 사람",
        source: { label: "세기몰", url: "https://www.saeki.co.kr/magazine/info?mgznId=3856" }
      }
    ]
  },
  {
    id: "meringue",
    emoji: "🍥",
    name: "머랭롤",
    chip: "머랭롤",
    desc: "구운 머랭을 롤처럼 말아 생크림·생과일을 넣은 디저트. 2026년 12월 검색 관심도가 2주 만에 9배로 뛰며 '연말 주인공'이 됐습니다.",
    note: "한 조각 1만~1만3,000원대. 백화점 팝업은 오픈런, 편의점은 가성비 버전으로 따라오는 중이에요.",
    basis: "12월 검색량·판매 속도 → 대기 난이도 → 가격 순.",
    items: [
      {
        id: "meringue-1",
        rank: 1,
        brand: "새들러하우스",
        name: "파블로바 롤케이크",
        price: "1만~1만3,000원",
        priceNote: "신사동 본점 · 신세계 강남 팝업 12/4~19",
        verdict: "바사삭 부서지는 머랭에 딸기 1kg. '천국의 맛'이라는 말이 붙은 이유.",
        good: [
          "2019년 파블로바 레시피를 발전시킨 머랭 + 베리잼 + 요거트 크림",
          "롤 하나에 딸기 1kg을 넣고 수확 시기에 맞춰 품종을 바꿈",
          "개점 직후 300개가 2시간여 만에 완판될 정도로 화제"
        ],
        caution: [
          "현장 대기 등록을 판매 시작(오후 1시)보다 일찍 해야 함",
          "조각 1만원대 — 부서진 제품만 남는 경우도 있음",
          "팝업·매장별 판매 시간이 다름"
        ],
        forWho: "연말 디저트 오픈런, 선물용 케이크 대체",
        source: { label: "연합뉴스", url: "https://www.yna.co.kr/view/AKR20261205031800030" }
      },
      {
        id: "meringue-2",
        rank: 2,
        brand: "러시아케익 (을지로)",
        name: "머랭롤 · 파블로바",
        price: "8,500원",
        priceNote: "케이크 대부분 8,500원 · 포장/배달 가능",
        verdict: "머랭롤 유행의 원조. 파삭한 겉에 체리 콩포트·마스카포네, 커피 5,000원대까지.",
        good: [
          "20년간 러시아 정통 케이크를 만들어 온 파티시에가 운영",
          "머랭이 입에서 사르르 녹고 안쪽은 쫀득·폭신하다는 후기",
          "메도빅 꿀케이크·나폴레옹도 함께 유명해 한 번에 비교 가능",
          "포장·배달은 대기 없이 가능"
        ],
        caution: [
          "머랭에서 계란 비린내가 났다며 호불호를 갈린 후기도 있음",
          "오후에는 머랭롤이 조기 품절 — 4시 이전 방문 권장",
          "매장 테이블이 적어 1시간 이용 제한, 수기 대기"
        ],
        forWho: "머랭롤 원조를 맛보려는 사람, DDP·동대문 나들이",
        source: { label: "아레나 옴므", url: "https://www.arenakorea.com/news/articleView.html?idxno=72149" }
      },
      {
        id: "meringue-3",
        rank: 3,
        brand: "온뒤 (연남동)",
        name: "딸기 크림치즈 머랭롤 · 딸기 파블로바",
        price: "가격 미확인",
        priceNote: "하프 사이즈 · 미니 2단",
        verdict: "유행 따라 급히 만든 게 아니라 4년 연구한 머랭, 계절 조합이 강점.",
        good: [
          "망고 요거트·라즈베리 크림치즈·얼그레이 무화과 등 조합이 다양",
          "말린 망고까지 넣어 씹는 재미를 더한 머랭롤",
          "겨울엔 딸기 파블로바·딸기 크림치즈 머랭롤을 준비"
        ],
        caution: [
          "가격·예약 방식은 공식 채널 확인 필요",
          "인기 메뉴는 조기 마감"
        ],
        forWho: "연남동 카페 투어, 머랭 식감을 제대로 비교하고 싶은 사람",
        source: { label: "하퍼스 바자", url: "https://www.harpersbazaar.co.kr/article/1914186" }
      },
      {
        id: "meringue-5",
        rank: 5,
        brand: "세븐일레븐",
        name: "다쿠아즈 생딸기 샌드",
        price: "7,900원",
        priceNote: "앱 예약 1,000개 이틀 완판 · 12/3 입고",
        verdict: "머랭롤은 아니지만 머랭 식감을 7,900원에 맛보는 가장 쉬운 길.",
        good: [
          "논산 설향 딸기와 생크림을 다쿠아즈 시트에 넣은 구성",
          "앱 예약 물량이 이틀 만에 완판될 만큼 반응이 뜨거움",
          "백화점 머랭롤(1만원대)보다 접근성이 좋음"
        ],
        caution: [
          "다쿠아즈라 머랭롤의 '롤' 식감과는 다름",
          "한정 물량·매장별 입고 차이"
        ],
        forWho: "머랭 디저트를 편의점에서 맛보고 싶은 사람",
        source: { label: "이투데이", url: "https://www.etoday.co.kr/news/view/2657370" }
      },
      {
        id: "meringue-4",
        rank: 4,
        brand: "안서리 베이킹랩",
        name: "콥 파블로바 · 딸기 초코퐁듀 파블로바",
        price: "가격 미확인",
        priceNote: "예약제 · 청담동",
        verdict: "숟가락으로 머랭을 깨 먹는 재미, 대신 예약 문턱이 높음.",
        good: [
          "호주에서 제과를 배운 파티시에가 만드는 파블로바",
          "콥 파블로바는 머랭을 깨 크림·과일과 한 숟가락에 담아 먹는 방식",
          "연말 모임용 '대왕 콥 파블로바'도 있음"
        ],
        caution: [
          "6개월 내 구매 이력이 있는 손님에게 예약 우선권 — 첫 구매는 특히 어려움",
          "가격·예약 가능일은 공식 블로그·캐치테이블 확인"
        ],
        forWho: "예약을 미리 준비하는 디저트 마니아",
        source: { label: "하퍼스 바자", url: "https://www.harpersbazaar.co.kr/article/1914186" }
      }
    ]
  },
  {
    id: "cvs",
    emoji: "🏪",
    name: "12월 편의점 신상",
    chip: "편의점 신상",
    desc: "12월 첫째 주에만 네 곳에서 신상이 쏟아졌습니다. 딸기·피스타치오·크리스마스 케이크가 키워드.",
    note: "입고일은 브랜드 발표 기준이라 매장마다 하루 이틀 차이가 날 수 있어요.",
    basis: "12월 출시 신상 중 화제성 → 가격 → 후기 순.",
    items: [
      {
        id: "cvs-1",
        rank: 1,
        brand: "CU",
        name: "카스테라 쫀득쿠키",
        price: "4,000원",
        priceNote: "47g · 214kcal · 12/1 출시",
        verdict: "카스테라 가루를 입은 마시멜로 쫀득쿠키, 4천원에 두쫀쿠 감성.",
        good: [
          "포슬한 카스테라 가루 + 바삭한 피스타치오 카다이프의 식감 대비",
          "겨울 시즌 '다시 돌아온 두바이 피스타치오' 시리즈의 대표 주자",
          "1,900~4,000원으로 가격대가 넓어 골라 사기 좋음"
        ],
        caution: [
          "카다이프·피스타치오 향은 호불호",
          "출시 직후라 후기가 아직 적음",
          "CU 단독이라 다른 편의점에선 못 만남"
        ],
        forWho: "두쫀쿠를 4천원에 맛보고 싶은 사람",
        source: { label: "CU 공식 안내(퍅미 정리)", url: "https://pyakmi.com/products/732" }
      },
      {
        id: "cvs-2",
        rank: 2,
        brand: "GS25",
        name: "로로멜로 떠먹는 딸기케이크",
        price: "가격 미확인",
        priceNote: "12/3부터 딸기 페스티벌 7종 순차 출시",
        verdict: "컵에 층층이 쌓은 생딸기와 우유크림, 숟가락 하나면 끝.",
        good: [
          "로로에프엔비 협업 '딸기 페스티벌' — 베이커리 4종 + 아이스 3종",
          "생딸기·딸기잼·우유크림을 층층이 쌓은 컵 케이크",
          "두바이 쫀득쿠키로 350만 개를 판 로로에프엔비의 기획력"
        ],
        caution: [
          "가격이 공개되지 않아 매장 확인 필요",
          "냉장 디저트라 이동 시간이 길면 모양·온도가 아쉬움"
        ],
        forWho: "생딸기 디저트를 컵으로 가볍게",
        source: { label: "서울신문", url: "https://www.seoul.co.kr/news/economy/2026/12/03/20261203500071" }
      },
      {
        id: "cvs-3",
        rank: 3,
        brand: "세븐일레븐",
        name: "헬로키티 하트티라미수 2종",
        price: "16,500원",
        priceNote: "사전예약 14,900원 · 12/23~24 수령",
        verdict: "하트 초코를 숟가락으로 톡 깨 먹는 2인 홈파티 케이크.",
        good: [
          "'깨먹는 티라미수'에 헬로키티를 입힌 크리스마스 에디션",
          "딸기우유 맛을 미니 라인 최초로 선보임",
          "사전예약 고객에게 헬로키티 보냉백 2만 개 한정 증정"
        ],
        caution: [
          "사전예약은 12/7 마감 — 지금은 매장 판매분만 가능",
          "수령일이 12/23~24로 지정됨",
          "1만 6,500원이라 혼자 먹기엔 부담"
        ],
        forWho: "2인 홈파티, 헬로키티 굿즈 수집",
        source: { label: "2026년 12월 편의점 신상 정리", url: "https://chuchuu.tistory.com/167" }
      },
      {
        id: "cvs-4",
        rank: 4,
        brand: "세븐일레븐",
        name: "산리오 페스츄리 딸기샌드",
        price: "3,600원",
        priceNote: "96g · 285kcal",
        verdict: "헬로키티 패키지에 생딸기+페이스트리, 사진 맛은 확실한 쪽.",
        good: [
          "제철 딸기와 바삭한 페스츄리를 넣은 겨울 한정 디저트",
          "귀여운 패키지로 사진 찍기 좋음"
        ],
        caution: [
          "딸기는 신선한데 크림이 조금 느끼하다는 후기",
          "시즌 한정·매장별 재고 차이"
        ],
        forWho: "산리오 굿즈와 사진을 함께 챙기는 사람",
        source: { label: "편의점 신제품 리뷰", url: "https://v.daum.net/v/WvqAFTJ6u3?f=p" }
      },
      {
        id: "cvs-5",
        rank: 5,
        brand: "GS25",
        name: "태극당 크림단팥빵",
        price: "3,400원",
        verdict: "서울에서 가장 오래된 빵집과 손잡은 클래식 간식빵.",
        good: [
          "태극당 협업 — 크림+단팥에 은은한 계피향",
          "3,400원으로 부담 없는 디저트"
        ],
        caution: [
          "단맛이 강한 편이라 커피와 함께가 좋음",
          "협업·한정 수량 상품이라 재고가 빠를 수 있음"
        ],
        forWho: "클래식 단팥빵을 좋아하는 사람",
        source: { label: "편의점 신상 모음", url: "https://pyakmi.com/new-products?category_id=1" }
      }
    ]
  },
  {
    id: "winter-drink",
    emoji: "☕",
    name: "카페 겨울 음료",
    chip: "카페 겨울 음료",
    desc: "스타벅스는 토피 넛, 저가 커피는 전통차·호떡·군고구마로 겨울을 겨냥했습니다.",
    note: "가격은 공식 공지 기준. 시럽·사이즈 옵션에 따라 달라질 수 있어요.",
    basis: "시즌 한정성 → 가격 → 실제 판매 규모·후기 순.",
    items: [
      {
        id: "winter-drink-1",
        rank: 1,
        brand: "스타벅스",
        name: "토피 넛 라떼",
        price: "6,700원",
        priceNote: "Tall · Grande 7,500 · Venti 8,300",
        verdict: "20년 넘게 크리스마스 시작을 알리는 스테디셀러, 누적 4천만 잔.",
        good: [
          "진한 에스프레소에 토피 넛 시럽과 견과류 풍미",
          "2002년 출시 이후 매년 겨울 돌아오는 안전한 선택",
          "윈터 e-프리퀀시 미션 음료에도 포함"
        ],
        caution: [
          "달콤한 시럽 베이스 — 단맛이 부담되면 시럽 조절 요청",
          "Tall 6,700원부터, 사이즈 업 시 가격 상승"
        ],
        forWho: "겨울이면 토피넛을 기다리는 사람",
        source: { label: "신세계그룹 뉴스룸", url: "https://www.shinsegaegroupnewsroom.com/starbucks-winter-christmas-season/" }
      },
      {
        id: "winter-drink-2",
        rank: 2,
        brand: "스타벅스",
        name: "살구 조이풀 메들리 티 라떼",
        price: "6,300원",
        priceNote: "Tall · 올해 신메뉴",
        verdict: "여름 쉐이큰 티의 겨울 변신, 살구·자스민 향이 가볍게 올라옴.",
        good: [
          "블랙·자스민·우롱 티에 살구 풍미를 더한 티 라떼",
          "올해 시즌 음료 4종 중 가장 저렴한 6,300원"
        ],
        caution: [
          "티 라떼라 우유·향 호불호가 있음",
          "재료 소진 시 조기 종료될 수 있음"
        ],
        forWho: "커피 대신 향긋한 티 라떼를 원하는 사람",
        source: { label: "스타벅스 시즌 음료 정리", url: "https://wonder2wonder.tistory.com/89" }
      },
      {
        id: "winter-drink-3",
        rank: 3,
        brand: "빽다방",
        name: "씨앗호떡라떼",
        price: "4,000원",
        priceNote: "HOT 551kcal · 당류 47g · 510ml",
        verdict: "호떡을 라떼로 갈아 넣은 겨울 한정, 씨앗 씹는 맛이 포인트.",
        good: [
          "호떡 풍미 베이스에 우유·미숫가루, 씨앗·견과 토핑",
          "HOT/ICE 모두 4,000원으로 가격이 착함",
          "빽스치노 4,500원, 아이스크림 3,200~4,700원으로 형태 선택"
        ],
        caution: [
          "HOT 기준 551kcal·당류 47g — 디저트로 계산해야 함",
          "일부 매장 제외, 겨울 시즌 한정"
        ],
        forWho: "호떡 맛을 음료로, 가성비 겨울 음료",
        source: { label: "빽다방 공식 메뉴", url: "https://paikdabang.com/menu/menu_new/" }
      },
      {
        id: "winter-drink-4",
        rank: 4,
        brand: "할리스",
        name: "군고구마 크림 라떼",
        price: "6,300원",
        priceNote: "R 6,300 · G 7,000 · HOT 459kcal",
        verdict: "군고구마에 우유 크림 한 스푼, 매년 기다려지는 겨울 시그니처.",
        good: [
          "고소한 군고구마 풍미에 부드러운 우유 크림",
          "HOT/ICE 가격이 같아 취향대로 선택",
          "리센느 콜라보 세트(13,500원)로 디저트와 함께"
        ],
        caution: [
          "HOT 459kcal·당류 35g",
          "일부 매장 제외·시즌 한정"
        ],
        forWho: "군고구마 디저트를 음료로 즐기고 싶은 사람",
        source: { label: "할리스 공식", url: "https://m.hollys.co.kr/mall/mallList.do" }
      },
      {
        id: "winter-drink-5",
        rank: 5,
        brand: "컴포즈커피",
        name: "대추쌍화차 · 청귤생강차",
        price: "가격 미확인",
        priceNote: "기존 전통차 2,900원대 · 전국 상시 판매",
        verdict: "대추차+쌍화차를 합치고 대추칩·견과 토핑까지, 3천원대 전통차.",
        good: [
          "대추의 단맛과 쌍화의 쌉싸름한 풍미를 결합",
          "대추칩·견과류 토핑으로 씹는 재미",
          "시즌 한정이 아닌 상시 판매라 겨울 이후에도 가능"
        ],
        caution: [
          "신메뉴 가격이 공개되지 않음(기존 전통차는 2,900원대)",
          "쌍화 향은 호불호"
        ],
        forWho: "커피 대신 따뜻한 전통차, 가성비",
        source: { label: "베타뉴스", url: "https://www.betanews.net/article/view/beta202612030049" }
      },
      {
        id: "winter-drink-6",
        rank: 6,
        brand: "메가MGC커피",
        name: "호턱모찌 베이글",
        price: "가격 미확인",
        priceNote: "240kcal · 겨울 간식",
        verdict: "시나몬 베이글 속 모찌+호떡 필링, 240kcal로 가벼운 편.",
        good: [
          "시나몬 슈가 베이글에 쫀득한 모찌와 호떡 스타일 필링",
          "240kcal로 베이커리 간식 중 가벼운 편",
          "컵어묵탕과 함께 겨울 세트로 즐기기 좋음"
        ],
        caution: [
          "가격·판매 매장이 공개되지 않음",
          "매장별 재고 차이"
        ],
        forWho: "커피와 함께 가벼운 겨울 간식",
        source: { label: "뉴시스", url: "https://www.newsis.com/view/NISX20261130_0003889034" }
      }
    ]
  },
  {
    id: "dubai",
    emoji: "🍪",
    name: "두쫀쿠",
    chip: "두쫀쿠",
    desc: "두바이 쫀득 쿠키. 카다이프·피스타치오를 마시멜로로 감싼 디저트로, 2026년 내내 편의점 디저트 매출 1등 공신이었습니다.",
    note: "개인 카페는 개당 6,000~10,000원, 편의점은 3,000~5,000원대. 피스타치오 원가에 따라 가격이 오른 이력이 있어요.",
    basis: "식감 완성도 → 가격 → 구매 난이도 순.",
    items: [
      {
        id: "dubai-1",
        rank: 1,
        brand: "CU × 올더어글리",
        name: "두바이식 쫀득쿠키",
        price: "4,700원",
        priceNote: "50g · 218kcal",
        verdict: "카페 두쫀쿠와 비교해도 밀리지 않는 촉촉한 피스타치오 스프레드.",
        good: [
          "냉동 카다이프 26.58%, 피스타치오 페이스트 19.49% 함유",
          "마시멜로 피가 얇아 카다이프 씹는 맛이 살아 있음",
          "전자레인지 5초면 쫀득함이 살아나는 간편함"
        ],
        caution: [
          "카카오 파우더가 두껍게 뿌려져 옷·손에 묻기 쉬움",
          "전자레인지를 오래 돌리면 마시멜로가 흘러내림",
          "피스타치오보다 땅콩·아몬드 풍미가 강하다는 후기"
        ],
        forWho: "편의점 두쫀쿠 입문, 촉촉한 스프레드를 좋아하는 사람",
        source: { label: "네이버 블로그 시식", url: "https://m.blog.naver.com/meoowming/224220697981" }
      },
      {
        id: "dubai-2",
        rank: 2,
        brand: "GS25 × 모모즈랩",
        name: "두바이 쫀득쿠키",
        price: "4,400원",
        priceNote: "2026년 상반기 가격 · 변동 가능",
        verdict: "마시멜로 피 얇고 카다이프 짭짤, '정석 두쫀쿠'에 가장 가깝다는 평가.",
        good: [
          "카다이프의 짭짤함과 마시멜로 밸런스가 좋다는 비교 후기",
          "편의점 두쫀쿠 4종 비교에서 1위로 꼽힘",
          "카페 두쫀쿠와 가장 비슷한 맛"
        ],
        caution: [
          "재고 찾기가 가장 어려움 — GS25 앱 재고 조회 필수",
          "원재료 가격 인상으로 가격이 오른 이력이 있음"
        ],
        forWho: "카페 두쫀쿠 맛을 편의점 가격에",
        source: { label: "네이버 블로그 비교", url: "https://m.blog.naver.com/jwchun3333/224210115573" }
      },
      {
        id: "dubai-3",
        rank: 3,
        brand: "세븐일레븐",
        name: "카다이프 쫀득볼",
        price: "3,600원",
        priceNote: "2026년 2월 3,200→3,600원 인상",
        verdict: "코코아 파우더 겉면에 피스타치오 향 진하게, 3,600원.",
        good: [
          "피스타치오 향이 가장 뚜렷하다는 비교 후기",
          "코코아 분말 겉면으로 카페형 식감을 재현",
          "세 편의점 중 상대적으로 구하기 쉬움"
        ],
        caution: [
          "향이 강해 호불호가 갈림",
          "가격 인상 이력(3,200→3,600원)"
        ],
        forWho: "피스타치오 향을 진하게 즐기는 사람",
        source: { label: "뉴스핌 비교", url: "https://www.newspim.com/news/view/20260121000893" }
      },
      {
        id: "dubai-4",
        rank: 4,
        brand: "설빙",
        name: "두바이초코설빙",
        price: "가격 미확인",
        priceNote: "누적 100만 개 · 12월 전월비 42%↑",
        verdict: "두쫀쿠를 빙수로. 시원한 변주로 100만 개를 넘긴 시즌 히트.",
        good: [
          "카다이프·피스타치오를 빙수로 풀어낸 변주",
          "12월 전월 대비 42% 성장, 약 18만 개 판매",
          "2인 이상 나눠 먹기 좋은 사이즈"
        ],
        caution: [
          "매장별 가격·판매 여부 확인",
          "혼자 먹기엔 큰 사이즈"
        ],
        forWho: "두쫀쿠 맛을 시원하게, 여럿이 나눠 먹기",
        source: { label: "겟뉴스", url: "https://www.getnews.co.kr/news/articleView.html?idxno=858039" }
      },
      {
        id: "dubai-5",
        rank: 5,
        brand: "동네 카페 두쫀쿠",
        name: "수제 두바이 쫀득쿠키",
        price: "6,000~10,000원",
        priceNote: "매장별 상이 · 오픈런 발생",
        verdict: "오픈런의 주인공. 크고 진하지만 가격은 편의점의 두 배.",
        good: [
          "큼직한 사이즈와 진한 피스타치오 스프레드",
          "매장마다 다른 개성·토핑"
        ],
        caution: [
          "피스타치오 원가 급등으로 6,500→8,000원 인상 사례",
          "위생·무허가 영업 등 두쫀쿠 관련 신고 19건(2025.11~2026.1) — 후기 많은 곳을 고르기",
          "오픈런·1인 구매 제한이 흔함"
        ],
        forWho: "진한 수제 두쫀쿠를 찾는 사람",
        source: { label: "한국경제", url: "https://www.hankyung.com/article/2026012381987" }
      }
    ]
  },
  {
    id: "tofu-pudding",
    emoji: "🥣",
    name: "대만 두화",
    chip: "대만 두화",
    desc: "두유로 만든 대만식 푸딩 '또우화(두화, 豆花)'. 흑당·타피오카·타로를 얹어 먹는 디저트로, 2026년 여름 백화점 팝업부터 편의점 제품까지 퍼졌습니다.",
    note: "브리프의 '투도우펀'과 헷갈리기 쉬운 메뉴라 따로 묶었어요. 투도우펀은 감자면 요리입니다.",
    basis: "접근성 → 가격 → 토핑 구성 순.",
    items: [
      {
        id: "tofu-1",
        rank: 1,
        brand: "마타토푸 또우화 (산해두화)",
        name: "또우화 3종 (흑당·땅콩·망고)",
        price: "팝업별 상이",
        priceNote: "더현대 서울 → 판교 → 목동 팝업",
        verdict: "타이베이 골목 그 맛. 흑당·땅콩·망고에 깨소펄까지, 단면이 예쁜 디저트.",
        good: [
          "부드러운 두부 푸딩에 흑당 시럽·타피오카·타로 토핑",
          "깨소펄·팥펄을 국내에 처음 도입해 식감을 강화",
          "더현대 서울 팝업을 시작으로 판교·목동까지 연속 흥행"
        ],
        caution: [
          "팝업이 끝나 상설 매장 여부는 공식 채널 확인 필요",
          "팝업마다 메뉴·가격이 달라 방문 전 확인"
        ],
        forWho: "대만 여행 감성, 두유 디저트 러버",
        source: { label: "KC F&B 공지", url: "https://www.kcfnb.com/post/%EC%82%B0%ED%95%B4%EB%91%90%ED%99%94-%EB%98%90%EC%9A%B0%ED%99%94-%ED%98%84%EB%8C%80%EB%B0%B1%ED%99%94%EC%A0%90-%EB%AA%A9%EB%8F%99%EC%A0%90-%ED%8C%9D%EC%97%85-open-8-31-%EC%9B%94-~9-17-%EB%AA%A9" }
      },
      {
        id: "tofu-2",
        rank: 2,
        brand: "풀무원",
        name: "두화(豆花) 2입",
        price: "3,880원",
        priceNote: "8입 11,490원은 코스트코 전용 · 소스 제외 90g당 70kcal",
        verdict: "집에서 3,880원. 소스 빼면 70kcal라 죄책감이 적은 두유 푸딩.",
        good: [
          "두유를 푸딩처럼 굳힌 대만식 디저트를 편의점·샵풀무원에서 구매",
          "흑당 소스가 동봉돼 취향껏 조절",
          "소스 제외 시 1개(90g) 70kcal"
        ],
        caution: [
          "소스를 빼면 담백해 토핑을 따로 준비하면 좋음",
          "대용량 8입은 코스트코에서만 판매"
        ],
        forWho: "집에서 가볍게 두유 디저트, 다이어트 간식",
        source: { label: "풀무원 뉴스룸", url: "https://news.pulmuone.co.kr/pulmuone/newsroom/viewNewsroom.do?id=2908" }
      },
      {
        id: "tofu-3",
        rank: 3,
        brand: "해피니스 디저트 (건대)",
        name: "계화두부푸딩 · 홍콩식 우유푸딩",
        price: "우유푸딩 5,000원",
        priceNote: "계화두부푸딩은 신메뉴 · 가격 매장 확인",
        verdict: "건대 중화거리에서 밤 12시까지, 두화부터 위위안까지 한 번에.",
        good: [
          "계화두부푸딩 신메뉴에 솽피나이·위위안·양즈간루까지 메뉴가 다양",
          "늦은 시간까지 영업해 술자리 후 해장 디저트로 인기",
          "네이버 방문자 리뷰 2,000건 이상"
        ],
        caution: [
          "두화보다 빙수·위위안이 주력이라 두화 선택지가 적음",
          "저녁 시간대 웨이팅"
        ],
        forWho: "건대에서 대만·홍콩 디저트를 한 번에",
        source: { label: "뽈레", url: "https://polle.com/place/3TyK9J/%ED%95%B4%ED%94%BC%EB%8B%88%EC%8A%A4%20%EB%94%94%EC%A0%80%ED%8A%B8" }
      },
      {
        id: "tofu-4",
        rank: 4,
        brand: "두딩 (강릉)",
        name: "두부 푸딩 5종",
        price: "5,000원",
        priceNote: "두부·흑임자·녹차·커피·초코 · 1인 1개",
        verdict: "강릉 초당두부로 만든 푸딩, 끝맛이 짭짤해 덜 달다.",
        good: [
          "강릉 초당두부를 사용해 부드럽고 고소함",
          "바닐라 향 뒤에 두부 맛이 은은하게 올라오고 끝맛이 짭짤",
          "5종(두부·흑임자·녹차·커피·초코)을 5,000원에"
        ],
        caution: [
          "월요일 정기휴무, 오후에는 맛이 하나씩 품절",
          "매장이 협소하고 주차가 애매함"
        ],
        forWho: "강릉 여행, 덜 단 디저트",
        source: { label: "네이버 블로그", url: "https://m.blog.naver.com/doongdoongionetwo/224316507930" }
      }
    ]
  },
  {
    id: "winter-snack",
    emoji: "🐟",
    name: "겨울 간식 신상",
    chip: "호떡·붕어빵",
    desc: "호떡·붕어빵이 카페와 편의점 메뉴판으로. 씨앗호떡을 크루아상·생크림빵·라떼로 비튼 신상과 아이스고구마맛탕까지.",
    note: "2026년 12월 셋째 주까지 순차 출시·입고가 이어지는 상품이 많아, 방문 전 앱 재고 확인이 필요해요.",
    basis: "출시 시점의 화제성 → 가격 → 구매 편의성 순.",
    items: [
      {
        id: "winter-snack-1",
        rank: 1,
        brand: "백억커피",
        name: "씨앗호떡 크루아상 붕어빵",
        price: "4,500원",
        priceNote: "2026.12.03 출시 · 1개",
        verdict: "붕어빵을 크루아상 반죽으로, 속은 씨앗호떡. 겉바속쫀을 노린 변주.",
        good: [
          "씨앗호떡 필링을 크루아상 붕어빵에 넣은 이색 조합",
          "같은 매장에서 미니 붕어빵(6개) 4,000원, 크루아상 붕어빵 4,500원도 선택 가능",
          "연유 버터떡·백억 호떡 등 겨울 간식 라인업이 탄탄함"
        ],
        caution: [
          "4,500원으로 일반 붕어빵보다 높은 가격",
          "매장별 판매 여부·재고 차이, 일부 매장은 주말 휴무"
        ],
        forWho: "붕어빵과 크루아상을 둘 다 좋아하는 사람",
        source: { label: "패스오더 메뉴", url: "https://app.passorder.co.kr/normal/f66f3718-1b4d-4e22-958c-92404c1458e1/menus" }
      },
      {
        id: "winter-snack-2",
        rank: 2,
        brand: "CU × 연세우유",
        name: "씨앗호떡 생크림빵",
        price: "3,600원",
        verdict: "씨앗호떡 풍미에 생크림을 채운 빵, 커피 없이도 달콤한 겨울 간식.",
        good: [
          "씨앗호떡 특유의 고소함과 달콤한 풍미를 살린 이색 디저트",
          "촉촉한 빵 속에 생크림을 넣어 부드러운 식감",
          "3,600원으로 편의점 디저트 중 무난한 가격"
        ],
        caution: [
          "생크림 제품이라 유통기한이 짧고 보관에 주의",
          "매장별 입고 차이"
        ],
        forWho: "호떡 맛을 빵으로, 커피와 함께 가벼운 간식",
        source: { label: "CU 공식 상품", url: "https://cu.bgfretail.com/product/view.do?category=product&gdIdx=28852" }
      },
      {
        id: "winter-snack-3",
        rank: 3,
        brand: "CU × 해들녘",
        name: "아이스고구마맛탕",
        price: "3,900원",
        priceNote: "국내산 고구마 64% · 11/28 출시",
        verdict: "따뜻한 맛탕을 급속냉동해 겉은 아작, 속은 촉촉. 겨울에도 아이스 디저트.",
        good: [
          "국내산 고구마를 64% 넣고 설탕 코팅을 입혀 겉바속촉",
          "전북 고창 해들녘영농조합법인 제조",
          "CU 단독 상품"
        ],
        caution: [
          "차갑게 먹는 맛탕이라 따뜻한 버전을 기대하면 다름",
          "설탕 코팅·당 함량은 고려"
        ],
        forWho: "고구마맛탕을 아이스로 즐겨보고 싶은 사람",
        source: { label: "퍅미", url: "https://pyakmi.com/products/729" }
      },
      {
        id: "winter-snack-4",
        rank: 4,
        brand: "이마트24",
        name: "아이스고구마맛탕 100g",
        price: "3,900원",
        priceNote: "9/3 출시 · 2+1 행사 기록",
        verdict: "얇고 길쭉한 모양으로 한입에, 아이스 맛탕을 가장 먼저 꺼낸 쪽.",
        good: [
          "달콤한 고구마 맛탕을 아이스크림처럼 즐기는 냉동 간식",
          "일본 제품보다 얇고 길쭉하게 만들어 먹기 편함",
          "대부분 매장에서 판매"
        ],
        caution: [
          "가격은 등록가 기준, 행사·재고는 매장 확인",
          "CU 제품과 맛·식감 비교해보는 재미"
        ],
        forWho: "아이스 맛탕을 처음 접하는 사람",
        source: { label: "편의점도감", url: "https://pyeondogam.com/p/1297/" }
      },
      {
        id: "winter-snack-5",
        rank: 5,
        brand: "이디야커피",
        name: "K-스트리트 푸드 (팥붕어빵·씨앗호떡 등 6종)",
        price: "붕어빵 3,200원",
        priceNote: "씨앗·잡채·피자호떡 · 햄치즈계란빵",
        verdict: "카페에서 붕어빵 6종을 골라 담는 재미, 배달앱 주문도 가능.",
        good: [
          "팥·슈크림 붕어빵, 씨앗·잡채·피자호떡, 햄치즈계란빵까지 6종",
          "전국 가맹점과 배달앱에서 주문 가능",
          "9월부터 운영해 온 안정적인 시즌 라인업"
        ],
        caution: [
          "호떡 가격은 매장·앱에서 확인 필요",
          "매장별 재고·조리 여부 차이"
        ],
        forWho: "한 번에 여러 겨울 간식을 골라 먹고 싶은 사람",
        source: { label: "푸드투데이", url: "https://www.foodtoday.or.kr/news/article.html?no=207833" }
      }
    ]
  }
];

/* =========================================================
   아이템별 추가 정보
   rating: 후기·인기·가격을 종합한 '편집 추천 별점'(5점 만점). 실제 평점 집계가 아닙니다.
   taste: 맛·식감 한 줄 요약
   store: 판매처
   mapQuery: 네이버 지도 검색어 (전국 브랜드는 브랜드명 → 내 주변 매장 검색)
   ========================================================= */
const ITEM_EXTRAS = {
  "tudoupin-1": { badge: "wide", rating: 4.5, taste: "탱글한 감자면 · 짭짤한 마라 국물 · 쫄깃 두부피", store: "명동본점 · 대학로점", mapQuery: "형제들투도어펀" },
  "tudoupin-2": { badge: "wide", rating: 4.2, taste: "쫄깃 감자면 · 진한 마라 국물 · 넉넉한 사리", store: "신촌본점", mapQuery: "마라여우 신촌" },
  "tudoupin-3": { badge: "season", rating: 4.0, taste: "꾸덕 로제마라 · 쫀득 알스지 · 진한 감칠맛", store: "논현점", mapQuery: "용용선생 논현점" },

  "oden-1": { badge: "season", rating: 4.6, taste: "칼칼한 국물 · 쫄깃 어묵 5종 · 밋밋한 물떡", store: "메가MGC커피 전국 가맹점", mapQuery: "메가MGC커피" },
  "oden-2": { badge: "wide", rating: 4.3, taste: "진한 국물 · 도톰 사각어묵 · 꼬들한 식감", store: "카페게이트 전국 가맹점", mapQuery: "카페게이트" },
  "oden-3": { badge: "season", rating: 4.1, taste: "따끈한 국물 · 무난한 어묵 · 출시 첫날", store: "바나커피 전국 가맹점", mapQuery: "바나커피" },
  "oden-4": { badge: "hot", rating: 4.2, taste: "진한 어묵 국물 · 골라 먹는 건더기 · 감성 공간", store: "서울 광진구 군자로 149-1", mapQuery: "사이사이 군자" },

  "cafe-tteok-1": { badge: "wide", rating: 4.6, taste: "탱글 분모자 · 달달매콤 · 안 불는 식감", store: "컴포즈커피 전국 가맹점", mapQuery: "컴포즈커피" },
  "cafe-tteok-2": { badge: "season", rating: 4.3, taste: "얼얼한 마라향 · 쫄깃 밀떡 · 짭짤한 국물", store: "메가MGC커피 전국 가맹점", mapQuery: "메가MGC커피" },
  "cafe-tteok-3": { badge: "wide", rating: 4.2, taste: "맵달 국물 · 쫄깃 밀떡 · 자극 적은 편", store: "카페게이트 전국 가맹점", mapQuery: "카페게이트" },
  "cafe-tteok-4": { badge: "season", rating: 3.9, taste: "달콤양념 · 쫄깃 떡 · 바삭 순대강정", store: "이디야커피 전국 가맹점", mapQuery: "이디야커피" },

  "fruit-mochi-1": { badge: "hot", rating: 4.7, taste: "통째 생과일 · 얇고 쫀득한 피 · 산뜻한 과즙", store: "성수 본점 · 서울역 · 주요 백화점", mapQuery: "한정선 성수" },
  "fruit-mochi-2": { badge: "hot", rating: 4.6, taste: "진한 가나슈 · 생과일 산미 · 쫀득 피", store: "잠실 롯데월드몰점", mapQuery: "고디바 롯데월드몰" },
  "fruit-mochi-3": { badge: "hot", rating: 4.5, taste: "꾸덕 요거트 크림 · 쫀득 떡 · 3,900원", store: "GS25 전국 매장", mapQuery: "GS25" },
  "fruit-mochi-4": { badge: "wide", rating: 3.9, taste: "산뜻한 요거트 · 찐득한 떡피 · 무난한 단맛", store: "CU 전국 매장", mapQuery: "CU" },
  "fruit-mochi-5": { badge: "wide", rating: 4.4, taste: "얇은 피 · 과일 단맛 집중 · 깔끔한 마무리", store: "서울 서대문구 연희로 117", mapQuery: "카시야 연희" },

  "meringue-1": { badge: "hot", rating: 4.8, taste: "바사삭 머랭 · 딸기 과즙 · 요거트 크림", store: "신사동 본점 · 신세계 강남 팝업", mapQuery: "새들러하우스" },
  "meringue-2": { badge: "hot", rating: 4.4, taste: "파삭한 머랭 · 체리 콩포트 · 진한 단맛", store: "서울 중구 을지로42길 7", mapQuery: "러시아케익 을지로" },
  "meringue-3": { badge: "hot", rating: 4.6, taste: "쫀득 머랭 · 크림치즈 · 계절 과일", store: "서울 마포구 연남로3길 13", mapQuery: "온뒤 연남" },
  "meringue-4": { badge: "hot", rating: 4.5, taste: "숟가락 머랭 · 크림+과일 · 달콤함", store: "서울 강남구 삼성로 755 2층", mapQuery: "안서리 베이킹랩" },
  "meringue-5": { badge: "season", rating: 4.0, taste: "바삭 다쿠아즈 · 생딸기 · 부드러운 크림", store: "세븐일레븐 전국 매장", mapQuery: "세븐일레븐" },

  "cvs-1": { badge: "season", rating: 4.4, taste: "포슬한 카스테라 · 바삭 카다이프 · 쫀득 마시멜로", store: "CU 전국 매장", mapQuery: "CU" },
  "cvs-2": { badge: "season", rating: 4.2, taste: "생딸기 · 우유크림 · 촉촉한 시트", store: "GS25 전국 매장", mapQuery: "GS25" },
  "cvs-3": { badge: "season", rating: 4.1, taste: "깨먹는 초코 · 커스터드 크림 · 2인용", store: "세븐일레븐 전국 매장", mapQuery: "세븐일레븐" },
  "cvs-4": { badge: "season", rating: 3.8, taste: "바삭 페스츄리 · 생딸기 · 진한 크림", store: "세븐일레븐 전국 매장", mapQuery: "세븐일레븐" },
  "cvs-5": { badge: "season", rating: 4.0, taste: "달콤 단팥 · 부드러운 크림 · 은은한 계피", store: "GS25 전국 매장", mapQuery: "GS25" },

  "winter-drink-1": { badge: "season", rating: 4.7, taste: "고소한 토피넛 · 진한 에스프레소 · 달콤함", store: "스타벅스 전국 매장", mapQuery: "스타벅스" },
  "winter-drink-2": { badge: "season", rating: 4.3, taste: "살구 향 · 자스민 티 · 가벼운 단맛", store: "스타벅스 전국 매장", mapQuery: "스타벅스" },
  "winter-drink-3": { badge: "season", rating: 4.1, taste: "호떡 풍미 · 고소한 미숫가루 · 씹는 씨앗", store: "빽다방 전국 매장(일부 제외)", mapQuery: "빽다방" },
  "winter-drink-4": { badge: "season", rating: 4.2, taste: "군고구마 · 부드러운 우유 크림 · 달콤함", store: "할리스 전국 매장", mapQuery: "할리스" },
  "winter-drink-5": { badge: "wide", rating: 4.0, taste: "대추 단맛 · 쌍화 쌉싸름 · 고소한 토핑", store: "컴포즈커피 전국 매장", mapQuery: "컴포즈커피" },
  "winter-drink-6": { badge: "season", rating: 4.0, taste: "시나몬 베이글 · 쫀득 모찌 · 호떡 필링", store: "메가MGC커피 전국 가맹점", mapQuery: "메가MGC커피" },

  "dubai-1": { badge: "wide", rating: 4.6, taste: "촉촉 스프레드 · 바삭 카다이프 · 얇은 마시멜로", store: "CU 전국 매장", mapQuery: "CU" },
  "dubai-2": { badge: "hot", rating: 4.5, taste: "짭짤 카다이프 · 얇은 피 · 진한 피스타치오", store: "GS25 전국 매장", mapQuery: "GS25" },
  "dubai-3": { badge: "wide", rating: 4.0, taste: "진한 피스타치오 향 · 코코아 파우더 · 쫀득함", store: "세븐일레븐 전국 매장", mapQuery: "세븐일레븐" },
  "dubai-4": { badge: "season", rating: 4.3, taste: "시원한 빙수 · 고소한 카다이프 · 달콤함", store: "설빙 전국 매장", mapQuery: "설빙" },
  "dubai-5": { badge: "hot", rating: 4.1, taste: "큼직한 사이즈 · 진한 스프레드 · 달콤함", store: "동네 베이커리·카페 (매장별)", mapQuery: "두쫀쿠" },

  "tofu-1": { badge: "season", badgeText: "팝업·기간 한정", rating: 4.6, taste: "부드러운 두유 푸딩 · 흑당 시럽 · 쫀득 펄", store: "더현대 서울 · 판교 · 목동 팝업", mapQuery: "마타토푸 또우화" },
  "tofu-2": { badge: "wide", rating: 4.2, taste: "담백한 두유 · 흑당 소스 · 부드러운 식감", store: "샵풀무원 · 코스트코(8입)", mapQuery: "샵풀무원" },
  "tofu-3": { badge: "wide", rating: 4.1, taste: "계화 향 · 부드러운 두부 · 다양한 토핑", store: "서울 광진구 아차산로30길 31", mapQuery: "해피니스 디저트 건대" },
  "tofu-4": { badge: "hot", rating: 4.4, taste: "고소한 초당두부 · 짭짤한 끝맛 · 쫀득함", store: "강원 강릉시 강릉대로 197", mapQuery: "두딩 강릉" },

  "winter-snack-1": { badge: "season", rating: 4.3, taste: "겉바속쫀 · 씨앗호떡 필링 · 버터 향", store: "백억커피 전국 매장", mapQuery: "백억커피" },
  "winter-snack-2": { badge: "season", rating: 4.0, taste: "고소한 씨앗호떡 · 생크림 · 촉촉한 빵", store: "CU 전국 매장", mapQuery: "CU" },
  "winter-snack-3": { badge: "wide", rating: 4.1, taste: "아작한 설탕 코팅 · 촉촉한 고구마 · 차가움", store: "CU 전국 매장", mapQuery: "CU" },
  "winter-snack-4": { badge: "wide", rating: 3.9, taste: "얇은 아이스 맛탕 · 달콤한 코팅 · 한입", store: "이마트24 전국 매장", mapQuery: "이마트24" },
  "winter-snack-5": { badge: "season", rating: 3.8, taste: "달콤한 팥 · 바삭한 붕어빵 · 고소한 씨앗", store: "이디야커피 전국 가맹점", mapQuery: "이디야커피" }
};


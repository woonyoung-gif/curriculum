// ===== Data Structure from TTL File =====
const educationData = {
    courses: [
        {
            id: 'elem_science_34',
            name: '초등 과학(3~4학년)',
            level: '초등'
        },
        {
            id: 'ms_gensoc',
            name: '중학교 일반사회',
            level: '중등'
        },
        {
            id: 'ms_korean_reading',
            name: '중학교 국어(읽기)',
            level: '중등'
        }
    ],
    
    resources: [
        {
            id: 'res_ncic',
            name: '국가교육과정정보센터(NCIC)',
            url: 'https://ncic.re.kr',
            provider: '국가교육과정정보센터'
        },
        {
            id: 'res_edunet_class_category5',
            name: '에듀넷 티-클리어(수업자료 카테고리 목록)',
            url: 'https://www.edunet.net/clssFlCtgr/list/5',
            provider: 'KERIS(한국교육학술정보원)'
        },
        {
            id: 'res_kocw_cview',
            name: 'KOCW(대학공개강의) - 강의/콘텐츠 보기',
            url: 'http://www.kocw.net/home/cview.do',
            provider: 'KOCW'
        },
        {
            id: 'res_kedi_ged_prostandard3',
            name: 'KEDI GED - 성취기준(교육과정/기준 관련)',
            url: 'https://ged.kedi.re.kr/intro/course/prostandard3.do',
            provider: '한국교육개발원(KEDI)'
        },
        {
            id: 'res_goe_pdf_20241230',
            name: '경기도교육청 자료(PDF)',
            url: 'https://www.goe.go.kr/resource/old/BBSMSTR_000000030136/BBS_202412300909035131.pdf',
            provider: '경기도교육청'
        },
        {
            id: 'res_snue_cntnts3115',
            name: '서울교육대학교(SNUE) 게시 콘텐츠',
            url: 'https://grad.snue.ac.kr/grad/cm/cntnts/cntntsView.do?mi=3163&cntntsId=3115',
            provider: '서울교육대학교'
        },
        {
            id: 'res_smart_science_ex3909',
            name: 'SMART 과학관 전시/학습자료(exid=3909)',
            url: 'https://smart.science.go.kr/exhibits/realm/view.action?menuCd=DOM_000000101006002000&contentsSid=92&exid=3909',
            provider: 'science.go.kr'
        }
    ],
    
    standards: [
        // 초등 3,4학년 과학
        {
            code: '4과01-01',
            course: '초등 과학(3~4학년)',
            description: '일상생활에서 힘과 관련된 현상에 흥미를 갖고, 물체를 밀거나 당길 때 나타나는 현상을 관찰할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_goe_pdf_20241230', 'res_ncic']
        },
        {
            code: '4과01-02',
            course: '초등 과학(3~4학년)',
            description: '수평잡기 활동을 통해 물체의 무게를 비교할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_goe_pdf_20241230', 'res_ncic']
        },
        {
            code: '4과01-03',
            course: '초등 과학(3~4학년)',
            description: '무게를 정확히 비교하기 위해서는 저울이 필요함을 알고, 저울을 사용해 무게를 비교할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_goe_pdf_20241230', 'res_ncic']
        },
        {
            code: '4과01-04',
            course: '초등 과학(3~4학년)',
            description: '지레, 빗면과 같은 도구를 이용하면 물체를 들어 올릴 때 드는 힘의 크기가 달라짐을 알고, 도구가 일상생활에서 어떻게 쓰이는지 조사하여 공유할 수 있다.',
            matchedResources: ['res_smart_science_ex3909', 'res_edunet_class_category5', 'res_goe_pdf_20241230', 'res_ncic']
        },
        {
            code: '4과02-01',
            course: '초등 과학(3~4학년)',
            description: '여러 가지 동물을 관찰하여 특징에 따라 동물을 분류할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        {
            code: '4과02-02',
            course: '초등 과학(3~4학년)',
            description: '다양한 환경에 서식하는 동물을 조사하여 동물의 생김새와 생활 방식이 환경과 관련되어 있음을 설명할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        {
            code: '4과02-03',
            course: '초등 과학(3~4학년)',
            description: '동물의 특징을 이용하여 일상생활에서 활용할 수 있는 생활용품을 설계하여 협력적으로 소통할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        {
            code: '4과03-01',
            course: '초등 과학(3~4학년)',
            description: '여러 가지 식물을 관찰하여 특징에 따라 식물을 분류할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        {
            code: '4과03-02',
            course: '초등 과학(3~4학년)',
            description: '다양한 환경에 서식하는 식물을 조사하여 식물의 생김새와 생활 방식이 환경과 관련되어 있음을 설명할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        {
            code: '4과03-03',
            course: '초등 과학(3~4학년)',
            description: '식물의 특징을 이용하여 일상생활에서 활용할 수 있는 생활용품을 설계하여 협력적으로 소통할 수 있다.',
            matchedResources: ['res_edunet_class_category5', 'res_snue_cntnts3115', 'res_ncic']
        },
        
        // 중학교 일반사회
        {
            code: '9사(일사)01-01',
            course: '중학교 일반사회',
            description: '사회화의 의미를 일상생활의 사례를 들어 설명하고, 사회화 과정에서 형성되는 자아 정체성에 대해 성찰한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)01-02',
            course: '중학교 일반사회',
            description: '사회적 지위와 역할의 의미를 설명하고, 일상생활에서 나타나는 역할 갈등 사례와 대응 방안을 탐색한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)01-03',
            course: '중학교 일반사회',
            description: '우리 사회에 나타나는 다양한 갈등과 차별의 사례를 조사하고, 이에 대처하는 시민의 자질에 대해 토의한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)02-01',
            course: '중학교 일반사회',
            description: '일상생활에서 접하는 문화의 사례를 탐색하고, 이를 바탕으로 문화의 의미와 특징을 도출한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)02-02',
            course: '중학교 일반사회',
            description: '우리 주변에서 활용되는 미디어들을 탐색하고, 미디어를 통해 경험하는 다양한 문화와 정보들을 비판적으로 검토한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)02-03',
            course: '중학교 일반사회',
            description: '여러 집단에서 나타나는 다양한 문화 사례들을 조사하고, 문화를 이해하는 바람직한 태도에 대하여 토의한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)03-01',
            course: '중학교 일반사회',
            description: '공동체 생활에 필요한 정치의 역할을 탐색하고, 다양한 정치 사례를 통해 민주주의의 의미와 필요성을 도출한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)03-02',
            course: '중학교 일반사회',
            description: '민주주의의 발전 과정을 검토하고, 이를 토대로 민주주의의 이념과 기본 원리를 도출한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9사(일사)03-03',
            course: '중학교 일반사회',
            description: '현대 민주주의의 특징과 과제를 검토하고, 우리나라 민주주의의 발전을 위한 제도적 방안과 시민의 역할에 대해 토의한다.',
            matchedResources: ['res_kocw_cview', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        
        // 중학교 국어(읽기)
        {
            code: '9국02-01',
            course: '중학교 국어(읽기)',
            description: '읽기는 사회⋅문화적 맥락에서 의미를 구성하는 과정임을 이해하며 사회적 독서에 참여하고 사회적 독서 문화 형성에 기여한다.',
            matchedResources: ['res_edunet_class_category5', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9국02-02',
            course: '중학교 국어(읽기)',
            description: '읽기 목적과 글의 구조를 고려하며 글을 효과적으로 요약한다.',
            matchedResources: ['res_edunet_class_category5', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9국02-03',
            course: '중학교 국어(읽기)',
            description: '독자의 배경지식과 글에 나타난 정보 등을 활용하여 글에 드러나지 않은 의도나 관점을 추론하며 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kedi_ged_prostandard3', 'res_ncic']
        },
        {
            code: '9국02-04',
            course: '중학교 국어(읽기)',
            description: '복합양식으로 구성된 글이나 자료의 내용 타당성과 신뢰성, 표현 방법의 적절성을 평가하며 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kocw_cview', 'res_ncic']
        },
        {
            code: '9국02-05',
            course: '중학교 국어(읽기)',
            description: '글에 사용된 다양한 설명 방법과 논증 방법을 파악하고, 그 타당성을 평가하며 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kocw_cview', 'res_ncic']
        },
        {
            code: '9국02-06',
            course: '중학교 국어(읽기)',
            description: '동일한 화제를 다룬 여러 글이나 자료를 주제 통합적으로 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kocw_cview', 'res_ncic']
        },
        {
            code: '9국02-07',
            course: '중학교 국어(읽기)',
            description: '진로나 관심 분야에 대한 다양한 책이나 자료를 스스로 찾아 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kocw_cview', 'res_ncic']
        },
        {
            code: '9국02-08',
            course: '중학교 국어(읽기)',
            description: '자신의 독서 상황과 수준에 맞는 글을 선정하고 읽기 과정을 점검⋅조정하며 읽는다.',
            matchedResources: ['res_edunet_class_category5', 'res_kocw_cview', 'res_ncic']
        }
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = educationData;
}

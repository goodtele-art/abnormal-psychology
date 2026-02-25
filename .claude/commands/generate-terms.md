이상심리학 전문가로서 지정된 카테고리의 이상심리학 용어 JSON 데이터를 생성하라.

## 입력

$ARGUMENTS (카테고리 코드 + 옵션)

예시:
- `ANXIETY` — 불안장애 카테고리 전체 생성
- `MOOD 30개` — 기분장애 30개 용어 생성
- `SCHIZO,PERSON` — 조현병 + 성격장애 2개 카테고리 동시 생성

## 카테고리 코드표

| 코드 | 한국어 | 영어 |
|------|--------|------|
| FOUND | 이상심리학 기초와 모형 | Foundations and Models |
| ASSESS | 평가와 진단분류 | Assessment and Classification |
| ANXIETY | 불안장애 | Anxiety Disorders |
| OBSESS | 강박 및 관련 장애 | OCD and Related Disorders |
| TRAUMA | 외상 및 스트레스 관련 장애 | Trauma and Stressor-Related Disorders |
| MOOD | 우울장애와 양극성 장애 | Mood Disorders |
| SCHIZO | 조현병 스펙트럼 장애 | Schizophrenia Spectrum |
| PERSON | 성격장애 | Personality Disorders |
| SUBST | 물질관련 및 중독 장애 | Substance and Addictive Disorders |
| SOMDIS | 신체증상 및 해리장애 | Somatic and Dissociative Disorders |
| EATING | 섭식장애 | Eating Disorders |
| SEXUAL | 성관련 및 충동조절 장애 | Sexual and Impulse-Control Disorders |
| NEURO | 신경발달 및 신경인지장애 | Neurodevelopmental and Neurocognitive Disorders |

## 용어 객체 스키마 (필수 12필드)

```json
{
  "id": "ANXIETY_GAD_001",
  "terminology": "범불안장애 (Generalized Anxiety Disorder)",
  "terminology_ko": "범불안장애",
  "terminology_en": "Generalized Anxiety Disorder",
  "category": "ANXIETY",
  "category_name": "불안장애 (Anxiety Disorders)",
  "definition": "다양한 상황에서 과도한 걱정과 불안이 6개월 이상 지속되는 장애",
  "definition_en": "A disorder characterized by excessive and persistent worry about various situations lasting at least six months",
  "significance": "가장 흔한 불안장애 중 하나로, 인지행동치료와 약물치료의 효과가 입증되어 있다",
  "key_researchers": [
    {"name_ko": "토머스 보코벡", "name_en": "Thomas Borkovec", "contribution": "걱정의 회피 이론 제안"}
  ],
  "related_concepts": [
    {"name_ko": "공황장애", "name_en": "Panic Disorder", "id": "ANXIETY_PD_002"}
  ],
  "sub_types": [],
  "quiz_hints": {
    "mnemonic": "GAD = 일반화된(G) 불안(A) 장애(D)",
    "differential": "범불안장애는 다양한 상황에 대한 만성적 걱정, 공황장애는 갑작스러운 공황 발작이 특징",
    "key_point": "핵심은 '통제할 수 없는 과도한 걱정'이 6개월 이상 지속되는 것",
    "common_mistake": "범불안장애와 공황장애를 혼동하는 것"
  }
}
```

## 레퍼런스

1. `CLAUDE.md`의 카테고리 코드표를 **반드시** 참조
2. `data/terms/` 폴더의 기존 파일을 읽어 **중복 ID 방지**
3. 기존 파일이 있으면 해당 카테고리의 마지막 ID 번호 이후부터 시작

## 작성 규칙

1. **ID 형식**: `{CATEGORY}_{약어}_{3자리숫자}` (예: `ANXIETY_GAD_001`)
2. **한/영 병기**: terminology 필드는 `"한국어 (English)"` 형식
3. **정의(definition)**: 1~2문장, 학술적이되 이해 가능한 수준
4. **definition_en**: 영어 정의 (이상심리학 교과서 수준)
5. **significance**: 이상심리학에서의 의의/중요성 1~2문장
6. **key_researchers**: 핵심 연구자 1~3명 (이름, 공헌)
7. **related_concepts**: 관련 개념 2~5개 (같은 과목 내 ID 참조)
8. **sub_types**: 하위 유형이 있는 개념만 포함 (없으면 빈 배열 `[]`)
9. **quiz_hints.mnemonic**: 암기 팁 (있으면 기재, 없으면 빈 문자열)
10. **quiz_hints.differential**: 유사 개념과의 구분점
11. **quiz_hints.key_point**: 시험/퀴즈 핵심 포인트
12. **quiz_hints.common_mistake**: 흔한 오답/오해

## 품질 기준

- 모든 필드가 빈 문자열 없이 채워질 것 (mnemonic 제외)
- 한국어 정의는 이상심리학 교과서 수준의 정확성
- 영어 용어는 DSM-5 / APA 기준
- 핵심 연구자(key_researchers)는 실제 해당 분야 대표 학자
- 대표 실험/이론이 있는 개념은 반드시 key_researchers에 포함
- 각 카테고리당 최소 30개 용어 생성

## 출력

- `data/terms/{category_code}.json` 파일로 저장
- 파일명은 소문자: `anxiety.json`, `mood.json` 등
- JSON 배열 형식: `[ {...}, {...}, ... ]`
- UTF-8 인코딩, 들여쓰기 2칸
- 생성 후 용어 수, 하위유형 포함 용어 수, 관련 개념 총 수 통계 출력

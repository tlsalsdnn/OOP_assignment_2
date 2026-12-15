# 개인 포트폴리오 개선 (객체지향 프로그래밍 과제)

## 1. 개선 대상 및 이유
- **개선 대상:** 대표 프로젝트(`#projects`) 섹션의 데이터 관리 및 화면 렌더링 방식
- **이전 방식:** `index.html` 내부에 프로젝트 항목을 직접 하드코딩하였습니다.
- **개선 이유:** 기존 방식은 프로젝트를 추가·수정할 때마다 HTML 구조를 직접 편집해야 해 실수할 여지가 크고, 필수 정보(제목 등)가 누락되어도 그대로 화면에 노출되는 문제가 있었습니다. 데이터와 화면 표시를 분리하여 유지보수가 용이하도록 구조를 개선하였습니다.
- 개선 전 코드: 파일로 업로드

## 2. 주요 객체의 역할과 협력 구조
- **`Project`:** 개별 프로젝트의 제목(`#title`), 설명(`#description`), 기술 스택(`#techStack`)을 캡슐화하여 관리합니다. 생성 시 제목이 비어 있거나 공백뿐이지 않은 경우 에러를 발생시킵니다. JavaScript 에서는 `#` 과 `get` 으로 정보 은닉을 할 수 있었습니다.
- **`ProjectRepository`:** 검증을 통과한 `Project` 인스턴스의 배열입니다. 프로젝트의 제목으로 찾아 1개의 프로젝트를 반환하는 `getByTitle` 과 프로젝트의 외부 요청 시 복사본을 반환하는 `getAll` 이 있습니다.
- **`ProjectRenderer`:** `ProjectRepository`로부터 유효한 프로젝트 목록을 전달받아 HTML 요소로 변환하고 DOM(`#project-list`)에 렌더링합니다.
- **협력 흐름:** `initProjects()`가 `projects.json`을 비동기로 읽어 각 항목을 `Project` 객체로 생성(규칙 검증) → `ProjectRepository`에 등록 → `ProjectRenderer`가 저장소를 조회해 화면에 출력합니다.

## 3. 객체 관의 관계 (Relationship)
- **집합 관계 (Aggregation)**: `ProjectRepository` - `Project`

  `ProjectRepository`는 내부 컬렉션(`#projects`)을 통해 다수의 `Project` 객체를 관리하는 1:N 포함 관계를 맺습니다.
- **연관 관계 (Association)**: `ProjectRenderer` - `ProjectRepository`

  `ProjectRenderer`는 생성자를 통해 `ProjectRepository`의 참조를 주입받아 유지하며, 렌더링 시점마다 getAll() 메시지를 보내 데이터를 요청합니다.
- **의존 관계 (Dependency)**: `ProjectRenderer` - `Project`

  `ProjectRenderer`는 저장소로부터 반환받은 `Project` 객체의 공개 getter(title, description, techStack)만을 사용해 화면을 구성합니다.
  
## 4. 적용한 객체지향 개념
- **캡슐화 및 정보 은닉:** Private 필드(`#`)를 사용해 외부에서 객체의 상태를 직접 수정할 수 없도록 제한하고, getter 및 `getAll()`에서 방어적 복사(`[...]`)를 적용해 불변성을 유지했습니다.
- **역할과 책임의 분리:** 데이터 검증(`Project`), 데이터 보관(`ProjectRepository`), UI 렌더링(`ProjectRenderer`)의 책임을 클래스별로 분리하여 HTML 구조가 바뀌어도 데이터 검증 로직은 영향을 받지 않습니다.

## 5. 동작 확인 및 테스트 사례

| 구분 | 테스트 조건 (입력) | 예상 결과 | 실제 확인 결과 |
| :--- | :--- | :--- | :--- |
| **정상 동작** | `projects.json`에 유효한 데이터(`"title": "예시 프로젝트 1"`) 입력 | `Project` 객체가 생성되어 저장소에 등록되고 정상 출력 | 제목, 설명, 기술 스택이 카드 형태로 정상 렌더링 |
| **경계·예외 상황** | 제목에 공백만 있는 데이터(`"title": " "`) 포함 | `Project` 생성자에서 예외를 발생시켜 객체가 생성되지 않고, 콘솔 경고 후 나머지 정상 항목만 표시 | 콘솔에 경고 메시지 출력 후 해당 항목 제외, 정상 항목 1건만 화면에 표시 |
| **확장·변경** | `projects.json`에 새로운 유효 프로젝트 객체 1건 추가 | HTML/JS 코드 수정 없이 새 프로젝트 카드가 목록에 자동 추가 | JSON 수정만으로 화면에 새 프로젝트 카드가 반영 |

## 6. 실행 방법 및 한계점
- **실행 방법:** VS Code `Live Server` 확장 프로그램을 사용하여 `index.html`을 실행하였습니다. (GitHub Pages 에서는 정상 동작)
- **한계점:** JSON 파일을 사용한 이유는 데이터를 파일로 분리시 관리를 용이하게 하기 위함이었지만, 현재 코드로는 영구적인 데이터의 수정 및 추가는 JSON 파일을 직접 수정해야지만 가능합니다. 이는 저의 웹프로그래밍 이해도가 아직 부족하기 때문입니다.

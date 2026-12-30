# Brian Yu

[블로그 열기](https://brianyu43.github.io/) · [새 글 쓰기](https://github.com/brianyu43/brianyu43.github.io/new/main/_posts)

GitHub Pages에서 Jekyll로 만드는 개인 블로그입니다.

## 글 올리기

1. 위의 **새 글 쓰기**를 누릅니다. 저장소에 쓰기 권한이 있는 계정으로 로그인해야 합니다.
2. 파일 이름에 게시 날짜와 글 주소를 적습니다. 예를 들어 `2026-12-30-first-note.md`를 쓰면 주소는 `/posts/first-note/`가 됩니다. 날짜는 한국 시간 기준으로 오늘이나 과거 날짜를 사용하세요.
3. 아래 형식으로 제목과 본문을 입력합니다. 첫 줄의 `---`부터 복사하세요.

```markdown
---
title: "글 제목"
---

첫 문단이 홈 화면의 글 요약으로 표시됩니다.

## 소제목

여기에 본문을 씁니다.
```

4. **Commit changes**를 누르고 `main`에 저장합니다. [배포 진행 상황](https://github.com/brianyu43/brianyu43.github.io/actions)을 확인한 뒤 블로그를 열면 새 글이 보입니다.

이 저장소의 파일과 수정 기록은 모두 공개됩니다. 비공개 초안은 이 저장소에 올리지 마세요.

## 관리

- 소개 문구는 `about.html`, 홈 인사는 `index.html`에서 수정합니다.
- 글 목록과 [구독 피드](https://brianyu43.github.io/feed.xml)는 게시한 글을 바탕으로 자동으로 만들어집니다.
- 글의 주소를 유지하려면 파일 이름의 날짜 뒤 부분을 그대로 두세요.

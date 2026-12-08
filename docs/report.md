# 報告

**使用ツール**：OpenCode v2.3.2

## 1. 発表で見せる操作（main で動作確認）

映画「Your Name」の座席予約アプリを、次の流れで操作する。

1. 劇場（TOHO Shinjuku など）・シアター・日付・時間を選び、「続ける」を押す
2. 座席を選ぶ（通常・VIP・カップル）。合計金額が自動で更新され、6席を超えると警告が出る
3. コンボ（ポップコーンとドリンク）の数量を選ぶ
4. 「予約確定」を押すと請求書のポップアップが出る。この時点では座席はまだ予約されない
5. 「支払い」を押す。支払い完了のメッセージが出て、「戻る」ボタンが現れる
6. 選択画面に戻り、同じ回に入り直すと予約済みの座席が残っている（再読み込みしても同じ）。別の回には影響しない

追加ルール：1席だけ空いてしまう選び方は予約できない。

- 確認結果：main で動いた
- 確認日：2026-12-08

## 2. チームでの発表

- 5分の発表をした

## 3. 自分が出した PR

| PR | 内容 | 対応 Issue |
|---|---|---|
| [#13](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/13) | Task 1：座席レイアウト・コンボカード・集計パネル | #4 |
| [#17](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/17) | Task 5：1席だけ空く選び方をブロック | #8 |
| [#18](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/18) | Task 6：UI の仕上げ | #12 |
| [#24](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/24) | Task 7：劇場・シアター・日付・時間の選択画面とバナー | #20 |
| [#28](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/28) | 画面を日本語化し、日付と時間を日本式の表示にした | なし |
| [#29](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/29) | 劇場・シアター選択画面 | なし |
| [#30](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/30) | README を日本語で書き直し | なし |
| [#31](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/31) | UI の日本語化 | なし |

ドキュメントの PR：[#1](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/1)、[#10](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/10)、[#11](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/11)、[#19](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/19)、[#23](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/23)

## 4. レビューした PR

TraAnhTho の PR をレビューし、すべて APPROVED にした。

- [#3](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/3)：要件とタスク分割
- [#14](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/14)：Task 2 座席選択と合計金額
- [#15](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/15)：Task 3 コンボ選択
- [#16](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/16)：Task 4 予約確定と localStorage 保存
- [#25](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/25)：Task 8 戻る機能と上映回ごとの保存
- [#27](https://github.com/nguyenvanbaoub2005/team-2-cinemabooking/pull/27)：Task 9 請求書・支払い

## 5. タスクの状況

- 私：Task 1、5、6、7（完了）
- TraAnhTho：Task 2、3、4、8、9（完了）
- Task 10（最終チェック）：Issue は Close 済み、担当者は未設定
- Task 1〜9 は完了し、main にマージ済み
- #28〜#31 にはレビューが付いていない

## 6. コース全体で何が変わったか（一言）

AI に任せきりで一気に作るやり方から、「要件 → タスク分割 → Issue → 1タスク1PR → 相互レビュー」の流れで、チームで確実に積み上げるやり方に変わった。

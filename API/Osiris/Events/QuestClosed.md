
### Full Definitions

`event QuestClosed((STRING)_QuestID)`

### Example(s)

```
IF
QuestClosed("ORI_Avatar_Karlach_SUB_ForgingOfTheHeart")
AND
DB_PermaDefeated(S_GLO_Gortash_b878a854-f790-4999-95c4-3f20f00f65ac)
THEN
PROC_ORI_Karlach_CloseMainQuest();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Origin_Karlach_PostEA)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestClosed)

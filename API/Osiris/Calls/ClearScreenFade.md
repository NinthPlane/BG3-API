
### Full Definitions

`call ClearScreenFade((CHARACTER)_Character, (REAL)_Seconds, (STRING)_FadeID, (INTEGER)_TimelineFade)`

`call ClearScreenFade((CHARACTER)_Character, (REAL)_Seconds, (STRING)_FadeID)`

### Example(s)

```
IF
TimerFinished("ORI_Karlach_RetryGortashAvatarDialog")
AND
DB_CantTalk(S_Player_Karlach_2c76687d-93a2-477b-8b18-8a14b549304c)
THEN
ClearScreenFade((CHARACTER)S_Player_Karlach_2c76687d-93a2-477b-8b18-8a14b549304c,1.0,"COL_KethericShowdown_KethericDefeated_6596d1d4-725f-6ba2-0c3f-07f3a5733b7f",1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_OriginMoments_Karlach)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearScreenFade)

### Description

Checks if `_Object` is on stage.

**Return Values:**

- `_Bool`:
  - 0: `_Object` is not on stage (off stage).
  - 1: `_Object` is on stage.

### Full Definitions

`query IsOnStage((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_DEN_AttackOnDen_SetupNPC(_Player_Wyll, "Gate", _)
AND
IsOnStage(_Player_Wyll, 0)
THEN
SetOnStage(_Player_Wyll, 1);
```

### See Also

- [WentOnStage](../Events/WentOnStage.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsOnStage)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsOnStage)
- [Source](https://docs.baldursgate3.game/index.php?title=IsOnStage)

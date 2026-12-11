### Description

Sends a script event `_EventName` (`OnScriptAnimation`) to the animation system (Genome) blueprint for `_Object`.

### Further Information

Used to switch the state of the animation blueprint.

### Full Definitions

`call SetAnimationEvent((GUIDSTRING)_Object, (STRING)_EventName)`

### Example(s)

```
PROC
PROC_UND_AdamantineForge_MovementAnimations(0)
AND
DB_UND_AdamantineForge_MovingItems(_Item)
THEN
SetAnimationEvent(_Item, "UND_AdamantineForge_WheelStop");
```

### See Also

- [SetAnimationEventInt](SetAnimationEventInt.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetAnimationEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetAnimationEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=SetAnimationEvent)

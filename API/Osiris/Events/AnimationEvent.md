### Description

Thrown whenever the animation system (Genome) throws the script event `_EventName` from the blueprint assigned to `_Object`.

Genome events need to be specifically marked for them to be sent to script.

### Further Information

When a level or savegame is loaded, objects are set to their desired animation state, which in turn will send animation events. The boolean `_WasFromLoad` is used to intercept or ignore these animation events.

For gameplay logic you will generally only want to intercept animation events called during gameplay, when `_WasFromLoad` is 0.

### Full Definitions

`event AnimationEvent((GUIDSTRING)_Object, (STRING)_EventName, (INTEGER)_WasFromLoad)`

### Example(s)

```
IF
AnimationEvent(_AdamantineForge_Hammer, "UND_AdamantineForge_HammerHit", _)
THEN
PlayEffect(_AdamantineForge_ShockwavePoint, VFX_Script_AdamantineForge_Shockwave, "", 1.0);
```

### See Also

- [SetAnimationEvent](../Calls/SetAnimationEvent.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AnimationEvent)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AnimationEvent)
- [Source](https://docs.baldursgate3.game/index.php?title=AnimationEvent)

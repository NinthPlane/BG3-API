### Description

In `TurnBasedTimerLaunch`, after using the call properly, a GUI element will appear to count the remaining number of rounds. This timer only can happen on Turn-Based Mode or Combat, exclusively, since the timer itself is tied to the Turn entity.

`_Entity` is a special parameter here because it is not important for the timer and is only used to get the parent Turn entity that handles the combat. So, after this call succeeds, the entity can die, be removed or whatever.

This timer can be cancelled using `TurnBasedTimerCancel`, using an `_Entity` in the combat (whatever entity is in combat) and the name of the timer.

After this timer ends, it throws an [ObjectTimerFinished](../Events/ObjectTimerFinished.md) event, it doesn’t have its own event. But this [ObjectTimerFinished](../Events/ObjectTimerFinished.md) event has one peculiarity: the `_Entity` will be always `NULL`. The reason behind this is, again, that `_Entity` is not tied to the one used on the call but the entity is the turn entity in charge of managing the time. Since [ObjectTimerFinished](../Events/ObjectTimerFinished.md) expects to return a `CHARACTER` or `ITEM`, and the turn entity is neither, it will return null instead.

### Further Information

- `_Entity` needs to be an entity that is active in combat. This entity will be used only to get the turn entity. Later, you can kill, destroy or Set Off Stage the entity without problems, because the timer itself will be only tied to a different turn entity we scripters cannot access.
- `_Timer`: the string identifier of the timer. This works exactly the same as other timers, like ObjectTimerLaunch.
- `_LocalizedTextKey`: this is the string for a Text Key stored in the `TranslatedStringKeys` editor.
- `_Time`: In milliseconds, the timer should be on multiples of six (6000 for one turn).

### Full Definitions

`call TurnBasedTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (STRING)_LocalizedTextKey, (INTEGER)_Time)`

### Example(s)

```
IF
EnteredCombat(_Entity,_CombatID)
THEN
TurnBasedTimerLaunch((GUIDSTRING)_Entity, (STRING)_Timer, (STRING)_LocalizedTextKey, (INTEGER)_Time);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TurnBasedTimerLaunch)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TurnBasedTimerLaunch)
- [Source](https://docs.baldursgate3.game/index.php?title=TurnBasedTimerLaunch)

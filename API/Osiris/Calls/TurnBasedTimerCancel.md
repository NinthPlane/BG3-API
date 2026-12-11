### Description

`TurnBasedTimerCancel` will cancel an active Turn based timer.

`_Entity` is a special parameter here because is not important for the timer and is only used to get the parent Turn entity that handles the combat. There is no need that the `_Entity` used here to be the same like the use on [TurnBasedTimerLaunch](TurnBasedTimerLaunch.md) call.

After this timer ends, it throws an [ObjectTimerFinished](../Events/ObjectTimerFinished.md) event, it doesn’t have its own event. But this [ObjectTimerFinished](../Events/ObjectTimerFinished.md) event has one peculiarity: the `_Entity` will be always `NULL`. The reason behind this is, again, that `_Entity` is not tied to the one used on the call but the entity is the turn entity in charge of managing the time. Since [ObjectTimerFinished](../Events/ObjectTimerFinished.md) expects to return a `CHARACTER` or `ITEM`, and the turn entity is neither, it will return null instead.

### Further Information

- `_Entity` needs to be an entity that is active in combat. This entity will be used only to get the turn entity and there is no need to be the same entity used for [TurnBasedTimerLaunch](TurnBasedTimerLaunch.md).
- `_Timer`: the string identifier of the timer. This works exactly the same as other timers, like call [ObjectTimerLaunch](ObjectTimerLaunch.md) needs to be an entity that is active in combat. This entity will be used only to get the turn entity. Later, you can kill, destroy or Set Off Stage the entity without problems, because the timer itself will be only tied to a different turn entity we scripters cannot access.

### Full Definitions

`call TurnBasedTimerCancel((GUIDSTRING)_Entity, (STRING)_Timer)`

### Example(s)

```
IF
LeftCombat(_Entity,_CombatID)
THEN
TurnBasedTimerCancel((GUIDSTRING)_Entity, (STRING)_Timer);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TurnBasedTimerCancel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TurnBasedTimerCancel)
- [Source](https://docs.baldursgate3.game/index.php?title=TurnBasedTimerCancel)

### Description

Reactions from behaviour scripts (for items) and Anubis (for characters and items) are normally only active if at least one player character is "nearby" (currently: within 30 metres). This routine can be used to force **`_Character`'**s reactions to remain active even if no player characters are nearby (and at the same time also activate all characters/items within a 30 metres radius of themselves), by passing **1** as **`_Bool`**. Once the object's behaviours no longer need to remain permanently active, you can make its activity status again depend on a player being nearby by calling it with **0** as **`_Bool`**.

This call increases an internal counter tied to the object every time you enable force-updating and decreases it again when you disable it. Force-updating only gets disabled when the counter is at zero (which is its initial value).

Combat participants are automatically force-updated for the duration of the combat.

This call also makes the object active on client, i.e., it will also be visible when moving the camera to its location even if no player is nearby.

### Further Information

Use this functionality very sparingly, as it can easily lead to a lot of unnecessary overhead.

### Full Definitions

`call SetForceUpdate((GUIDSTRING)_Target, (INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_Jailbreak_TryForceUpdateGuard((CHARACTER)_Guard)
AND
IsForceUpdate(_Guard, 0)
THEN
DB_Jailbreak_ForceUpdatedGuard(_Guard);
SetForceUpdate(_Guard, 1);
```

### See Also

- [IsForceUpdate](../Queries/IsForceUpdate.md)
- [Activated](../Events/Activated.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetForceUpdate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetForceUpdate)
- [Source](https://docs.baldursgate3.game/index.php?title=SetForceUpdate)

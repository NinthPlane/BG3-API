### Description

Tries to remove all unresolved crimes registered for the player character `_Character`.

### Further Information

You can first check with [CharacterCanIgnoreActiveCrimes](CharacterCanIgnoreActiveCrimes.md) whether all crimes for the character can be removed.

Returns failure if some crime cannot be removed. This can happen if a player is currently being interrogated for a crime.

In case of failure, every crime that could be removed is still removed.

### Full Definitions

`query CharacterIgnoreActiveCrimes((CHARACTER)_Character, [out](INTEGER)_Bool)`

### Example(s)

```
PROC
PROC_HAV_Siege_TeleportCinematicActors()
AND
DB_HAV_Siege_CinematicPlayerPos(_Pos)
AND
DB_Players(_Player)
AND
DB_InRegion(_Player,_Siege_CinematicIncludeZone)
AND
CharacterIgnoreActiveCrimes(_Player, _)
THEN
DB_NOOP(1);
```

### See Also

- [CharacterCanIgnoreActiveCrimes](CharacterCanIgnoreActiveCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterIgnoreActiveCrimes)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterIgnoreActiveCrimes)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterIgnoreActiveCrimes)

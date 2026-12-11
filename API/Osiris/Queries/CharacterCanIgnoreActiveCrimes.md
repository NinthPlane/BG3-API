### Description

Check whether all unresolved crimes registered for the player character `_Character` can be removed.

### Further Information

The only case in which this query can fail (other than by specifying invalid parameters), is when `_Character` is currently being confronted for one their crimes (= in a crime dialog).

This query does not actually ignore/stop any crimes. If this query succeeds, use [CharacterIgnoreActiveCrimes](CharacterIgnoreActiveCrimes.md) to perform the operation.

### Full Definitions

`query CharacterCanIgnoreActiveCrimes((CHARACTER)_Character, [out](INTEGER)_Bool)`

### See Also

- [CharacterIgnoreActiveCrimes](CharacterIgnoreActiveCrimes.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterCanIgnoreActiveCrimes)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterCanIgnoreActiveCrimes)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterCanIgnoreActiveCrimes)

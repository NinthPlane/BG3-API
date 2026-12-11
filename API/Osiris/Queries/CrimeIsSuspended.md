### Description

Returns whether a disturbance is **suspended**.

Parameters:

- `_CrimeID`: the disturbance’s ID
- `_Bool`: `1` if the disturbance is suspended, `0` otherwise.

### Further Information

Suspending is a deliberate process done to a disturbance of a given `_CrimeID` with **CrimeSuspend**.

### Full Definitions

`query CrimeIsSuspended((INTEGER)_CrimeID, [out](INTEGER)_IsSuspended)`

### See Also

- [CrimeSuspend](../Calls/CrimeSuspend.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CrimeIsSuspended)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CrimeIsSuspended)
- [Source](https://docs.baldursgate3.game/index.php?title=CrimeIsSuspended)

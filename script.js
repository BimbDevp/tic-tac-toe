function createPlayer(name, marker){
    const getMarker = () => marker;

    return {name, marker, getMarker};
}

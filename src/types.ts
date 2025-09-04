/**
 * ACTION per la gestione del FILE SYSTEM
 * fanno tutte riferimento alla "baseDir" 
 */
export enum Actions {

	/** 
	 * lista della directory  
	 * payload(:string) path directory
	*/
	LIST = "list",

	/** 
	 * crea una nuova directory 
	 * payload(:string) 
	 * */
	NEW_DIR = "newDir",

	MOVE = "move",
	RENAME = "rename",
	DELETE = "delete",
	NEW_TEXT = "newText",
	GET_TEXT = "getText",
}

/**
 * Tipo di "FsItem"
 */
export enum FsType {
	FILE = 0, DIR
}

/**
 * Tipo di"item" presente in una directory
 */
export interface FsItem {
	/** nome del file o directory */
	name: string,
	/** tipo di item */
	type: FsType,
	/** path della directory che contiene questo item */
	parent: string,
}

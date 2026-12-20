export function arrayFilter<
	T,
	U extends T,
>(
	array: readonly T[],
	excluded: readonly U[],
): Exclude<
	T,
	U
>[] {
	return array.filter((item) => {
		return !excluded.some((excludedItem) => {
			return excludedItem === item;
		});
	}) as Exclude<
		T,
		U
	>[];
}

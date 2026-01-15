namespace casting {
    let idade: any = 32;
    (idade as number).toFixed()

    let nome: string = 56 as unknown as string;
}
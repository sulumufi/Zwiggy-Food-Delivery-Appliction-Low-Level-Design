class MenuItem {
  constructor(
    private code: string,
    private name: string,
    private price: number
  ) {}

  public getCode = (): string => {
    return this.code;
  };

  public setCode = (code: string): void => {
    this.code = code;
  };

  public getName = (): string => {
    return this.name;
  };

  public setName = (name: string): void => {
    this.name = name;
  };

  public getPrice = (): number => {
    return this.price;
  };

  public setPrice = (price: number): void => {
    this.price = price;
  };
}

export { MenuItem };

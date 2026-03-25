declare module 'postcss-pxtorem' {
  import { PluginCreator } from 'postcss';

  interface Options {
    rootValue?: number | ((input: any) => number);
    unitPrecision?: number;
    propList?: string[];
    selectorBlackList?: Array<string | RegExp>;
    replace?: boolean;
    mediaQuery?: boolean;
    minPixelValue?: number;
    exclude?: string | RegExp | ((file: string) => boolean);
  }

  const pxtorem: PluginCreator<Options>;
  export default pxtorem;
}
import { MetadataFilter, MetadataOperator, Metafield, Translation } from "@maioradv/types"

export type NumberClause = number | number[] | undefined
export type StringClause = string | undefined
export type DateClause = string | Date | undefined
export type BooleanClause = boolean | undefined
export type EnumClause<T> = T | T[] | undefined
export type OneEnumClause<T> = T | undefined
export type ObjectClause<T> = T | T[] | undefined
export type MetafieldClause = Partial<Metafield>
export type TranslationClause = Partial<Translation>
export type MetadataClause = {
  path:string,
  operator:MetadataOperator,
  value:MetadataFilter['value']
}

export type ClausesDto = Record<string,NumberClause|StringClause|DateClause|BooleanClause|EnumClause<unknown>|OneEnumClause<unknown>|ObjectClause<unknown>>

export type DefaultClausesDto = {
  id?:NumberClause,
  createdAt?:DateClause,
  updateAt?:DateClause,
  minCreatedAt?:DateClause,
  maxCreatedAt?:DateClause,
  minUpdatedAt?:DateClause,
  maxUpdatedAt?:DateClause,
}

export type ClausesOptions = {
  applyMetadataTransformerTo?:string[]
}

export function where(args:ClausesDto,opts:ClausesOptions = {}): Record<string,any> {
  const res = {}
  Object.keys(args).forEach(function(key) {
    if(key === 'metafields') {
      res[key] = args[key] instanceof Array ? (args[key] as Array<any>).map(MetafieldStringify).join() : MetafieldStringify(args[key] as any)
    }
    else if(key === 'translations') {
      res[key] = args[key] instanceof Array ? (args[key] as Array<any>).map(TranslationStringify).join() : TranslationStringify(args[key] as any)
    }
    else if(key === 'metadata' || opts?.applyMetadataTransformerTo?.includes(key)) {
      res[key] = args[key] instanceof Array ? (args[key] as Array<any>).map(MetadataStringify).join() : MetadataStringify(args[key] as any)
    }
    else {
      res[key] = args[key] instanceof Array ? (args[key] as Array<any>).join() : args[key]
    }
  });
  return res;
}

export function MetafieldStringify(object:MetafieldClause) : string {
  return `${object.key || ''}:${object.value || ''}`
}

export function TranslationStringify(object:TranslationClause) : string {
  return `${object.key || ''}:${object.locale || ''}:${object.value || ''}`
}

export function MetadataStringify(object:MetadataClause) : string {
  const value = object.value === null ? 'null' : object.value ?? '';
  return `${object.path || ''}:${object.operator || ''}:${value}`
}

export type WhereClausesDto<T extends ClausesDto> = T & DefaultClausesDto
export interface ResultListType {
    seqNo: string
    commCd: string
    dtlCd: string
    cdNm: string
    ord: string
    useYn: string
}

export interface DataType {
    bathCd: string
    deposit: string
    depositTotal: string
    directionCd: string
    entrancePwd: string
    etc: string
    monthlyRent: string
    moveInCd: string
    phoneNo1: string
    phoneNo2: string
    premiumFee: string
    premiumYn: string
    prodAddr: string
    prodDtlAddr: string
    prodNo: string
    prodRoadAddr: string
    rcmCd: string
    rentTotal: string
    roomCd: string
    salePrice: string
    title: string
    tradeType: string
    type: string
    unitNo: string
    unitPwd: string
    [key: string]: string
}

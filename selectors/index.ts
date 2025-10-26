import common from '../selectors/common.json';
import bitsPayable from '../selectors/bitsPayable.json';

export class Selectors{
    loginSelectors = common.login;
    homePageSelectors = common.homePage;
    suritiesPageSelectors = bitsPayable.surities;
    chitPledgeSelectors = bitsPayable.chitPledge;
    makeAdjustmentSelectors = bitsPayable.makeAdjustment;
    reAuctionSelectors = bitsPayable.reAuction;
    individualSelectors = bitsPayable.individual;
    suritytypesSelectors =bitsPayable.surityTypes;
    customerInformationSelectors = bitsPayable.customerInformation;
}
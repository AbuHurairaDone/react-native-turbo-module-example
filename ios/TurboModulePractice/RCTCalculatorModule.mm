#import "RCTCalculatorModule.h"
#import <ReactCommon/RCTTurboModule.h>

@interface RCTCalculatorModule() <NativeCalculatorSpec>
@end

@implementation RCTCalculatorModule

RCT_EXPORT_MODULE(Calculator)

- (void)add:(double)a b:(double)b resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject {
    resolve(@(a + b));
}
- (void)sub:(double)a b:(double)b resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject {
    resolve(@(a - b));
}


- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeCalculatorSpecJSI>(params);
}

@end
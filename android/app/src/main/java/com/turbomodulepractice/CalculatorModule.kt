package com.turbomodulepractice

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = CalculatorModule.NAME)
class CalculatorModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun add(a: Double, b: Double, promise: Promise) {
        promise.resolve(a + b)
    }
    @ReactMethod
    fun sub(a: Double, b: Double, promise: Promise) {
        promise.resolve(a - b)
    }

    companion object {
        const val NAME = "Calculator"
    }
}
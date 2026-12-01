import sys
import os
import glob
sys.path.insert(0, r"C:\Users\User\AgriPulse_AI")
from app.ai_engine import EdgeAIEngine

def run_tests():
    engine = EdgeAIEngine()

    tests = [
        # (filepath, expected_valid, expected_healthy, expected_disease_id, hint_crop)
        (r"C:\Users\User\AgriPulse_AI\app\static\img\caterpillar_armyworm.jpg", True, False, "cor_army_19", "Maize"),
        (r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1794831918762_129f11f1.jpg", True, False, "cor_army_19", None),
        (r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1795962129032_a7b24d1b.jpg", False, False, "non_plant_00", None),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\user_tests\cats_crop.jpg", False, False, "non_plant_00", None),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\healthy_corn_field.jpg", True, True, "hlth_00", "Maize"),
        (r"C:\Users\User\.gemini\antigravity\brain\a42fc7f6-cd4c-41bf-8073-d2e56a8b413e\.user_uploaded\media_1795963223966_7d5d8197.jpg", True, True, "hlth_00", None),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\cotton_curl.jpg", True, False, "clcuv_01", "Cotton"),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\wheat_rust.jpg", True, False, "wht_rust_02", "Wheat"),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\mango_anth.jpg", True, False, "mng_anth_03", "Mango"),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\tomato_blight.jpg", True, False, "tom_blight_04", "Tomato"),
        (r"C:\Users\User\AgriPulse_AI\app\static\img\healthy_leaf.jpg", True, True, "hlth_00", None),
    ]

    passed = 0
    failed = 0
    print("="*75)
    print("       AgriPulse AI - Clinical Diagnostic Verification Suite")
    print("="*75)

    for path, exp_val, exp_hlth, exp_dis, hint in tests:
        if not os.path.exists(path):
            print(f"[SKIP] File not found: {path}")
            continue

        with open(path, "rb") as f:
            data = f.read()

        res = engine.predict(image_bytes=data, filename=os.path.basename(path), hint_crop=hint)

        val_match = (res.get("is_valid_crop") == exp_val)
        hlth_match = (res.get("is_healthy") == exp_hlth)
        dis_match = (res.get("disease_id") == exp_dis)

        status = "PASSED" if (val_match and hlth_match and dis_match) else "FAILED"
        if status == "PASSED":
            passed += 1
            icon = "[PASS]"
        else:
            failed += 1
            icon = "[FAIL]"

        print(f"{icon} {os.path.basename(path)[:32]:32s} -> Got: {res.get('disease_id'):12s} ({'Healthy' if res.get('is_healthy') else 'Diseased'}) | Exp: {exp_dis:12s} ({'Healthy' if exp_hlth else 'Diseased'}) | Valid: {res.get('is_valid_crop')}")

    print("="*75)
    print(f"Results: {passed} Passed, {failed} Failed out of {passed+failed} tests.")
    print("="*75)
    return failed == 0

if __name__ == "__main__":
    success = run_tests()
    sys.exit(0 if success else 1)

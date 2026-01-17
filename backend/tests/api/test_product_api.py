def test_get_product_returns_expected_response_shape(client):
    """
    前提: product_id=1 がDBに存在すること
    """
    res = client.get("/products/1")
    assert res.status_code == 200

    body = res.json()

    assert "id" in body
    assert "features" in body
    assert isinstance(body["features"], dict)

    # features の代表キー
    assert "allergen_egg" in body["features"]
    assert "restriction_vegan" in body["features"]

    # 値の型
    assert isinstance(body["features"]["allergen_egg"], bool)
    assert isinstance(body["features"]["restriction_vegan"], bool)
